import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import { DEFAULT_RESTAURANT_ID, getRestaurantId, tenantKey } from './tenant.js';

/*
 * Firestore sync architecture
 * ---------------------------
 * - List entities (orders, customers, cash entries, products, ...) are stored
 *   as individual documents in dedicated subcollections, so two devices never
 *   overwrite each other's whole dataset and no document ever approaches the
 *   1 MiB Firestore limit.
 * - Small singleton/meta values (settings, stock categories, order sequences,
 *   deleted order tombstones) stay as JSON strings in `localData/{key}`.
 * - localStorage remains the synchronous local cache used by the UI. The sync
 *   layer diffs every write, pushes only changed documents and merges remote
 *   snapshots back into localStorage.
 * - Legacy `localData/{key}` blobs for list entities are migrated once into
 *   their collections and deleted afterwards.
 */

const BLOB_KEY_NAMES = [
  'stock_categories_v1',
  'settings_v1',
  'order_sequences_v1',
  'deleted_orders_v1',
];

const MENU_KEY_NAMES = ['products_v1', 'menu_categories_v1', 'settings_v1', 'tables_v1'];

function customerDocId(customer) {
  const raw = String(customer?.phone || '').trim();
  const digits = raw.replace(/[^\d]/g, '');
  if (digits) return 'c_' + (raw.startsWith('+') ? 'intl_' : '') + digits;
  const seed = String(customer?.createdAt || '') + '|' + String(customer?.name || '') + '|' + raw;
  return 'c_' + encodeDocId(seed || 'unknown');
}

function encodeDocId(raw) {
  const encoded = encodeURIComponent(String(raw));
  return encoded === '.' || encoded === '..' ? '_' + encoded : encoded;
}

const COLLECTION_DEFS = [
  {
    keyName: 'orders_v1',
    path: 'orders',
    limit: 500,
    sortField: 'createdAt',
    preserveOrder: false,
    tombstone: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'qr_orders_v1',
    path: 'qrOrders',
    limit: 80,
    sortField: 'createdAt',
    preserveOrder: false,
    tombstone: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'customers_v1',
    path: 'customers',
    limit: 500,
    sortField: 'createdAt',
    preserveOrder: false,
    neverDelete: true,
    idOf: customerDocId,
    rawIdOf: item => item?.phone,
  },
  {
    keyName: 'cash_v1',
    path: 'cashEntries',
    limit: 300,
    sortField: 'date',
    preserveOrder: false,
    neverDelete: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'cash_sessions_v1',
    path: 'cashSessions',
    limit: 100,
    sortField: 'openedAt',
    preserveOrder: false,
    neverDelete: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'products_v1',
    path: 'products',
    preserveOrder: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'tables_v1',
    path: 'tables',
    preserveOrder: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'stock_v1',
    path: 'stockItems',
    preserveOrder: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
  {
    keyName: 'menu_categories_v1',
    path: 'menuCategories',
    preserveOrder: true,
    idOf: item => item?.id,
    rawIdOf: item => item?.id,
  },
];

let stopListening = null;
let attachedDb = null;
let attachedUser = null;
let attachedRestaurantId = DEFAULT_RESTAURANT_ID;
let attachedBasePath = null;
let applyingRemote = false;
let originalSetItem = null;
let originalRemoveItem = null;
let menuPublishTimer = null;
let publishedTablesSignature = null;

let blobStates = new Map(); // scoped localStorage key -> { key, pendingTimer }
let collectionStates = []; // [{ def, key, colRef, pending: Map<docId, op> }]
let collectionStateByKey = new Map();
let blobKeySet = new Set();
let menuKeySet = new Set();

function dispatchSyncError(context, error) {
  try { console.warn('[RestoPilot] ' + context, error || ''); } catch (_) { /* ignore */ }
  try { window.dispatchEvent(new CustomEvent('restopilot:sync-error')); } catch (_) { /* ignore */ }
}

function parseLocalJson(key, fallback) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || 'null');
    return value == null ? fallback : value;
  } catch (_) {
    return fallback;
  }
}

function parseList(raw) {
  if (!raw) return [];
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function stripInternal(raw) {
  const data = {};
  Object.keys(raw || {}).forEach(key => {
    if (key === '_syncSort' || key === '_syncPos') return;
    data[key] = raw[key];
  });
  return data;
}

function docIdFor(def, item) {
  try {
    const raw = def.idOf(item);
    if (raw === undefined || raw === null || raw === '') return '';
    return encodeDocId(raw);
  } catch (_) {
    return '';
  }
}

function sortValueFor(def, item) {
  if (!def.sortField) return '';
  const value = item?.[def.sortField];
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value).padStart(16, '0');
  }
  return '';
}

function isTombstoned(def, rawId) {
  if (!def.tombstone || rawId === undefined || rawId === null) return false;
  const key = tenantKey('deleted_orders_v1', attachedRestaurantId);
  try {
    const list = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(list) && list.includes(rawId);
  } catch (_) {
    return false;
  }
}

function isLocalNewer(localItem, remoteItem) {
  if (!localItem || !remoteItem) return false;
  const fields = ['updatedAt', 'date', 'createdAt'];
  for (const field of fields) {
    if (localItem[field] || remoteItem[field]) {
      const localTime = Date.parse(localItem[field] || '') || 0;
      const remoteTime = Date.parse(remoteItem[field] || '') || 0;
      if (localTime !== remoteTime) return localTime > remoteTime;
    }
  }
  return false;
}

function normalizeEntries(def, entries, maxLimit) {
  let list = entries.filter(entry => entry && entry.data);
  if (def.tombstone) {
    list = list.filter(entry => !isTombstoned(def, def.rawIdOf(entry.data)));
  }
  if (def.preserveOrder) {
    list = list
      .map((entry, index) => ({ ...entry, pos: Number.isFinite(Number(entry.pos)) ? Number(entry.pos) : index }))
      .sort((a, b) => (a.pos - b.pos) || String(a.id).localeCompare(String(b.id)));
  } else {
    list = list.sort((a, b) => {
      const av = sortValueFor(def, a.data);
      const bv = sortValueFor(def, b.data);
      if (av !== bv) return av < bv ? 1 : -1;
      return String(a.id).localeCompare(String(b.id));
    });
  }
  if (maxLimit && list.length > maxLimit) list = list.slice(0, maxLimit);
  return list.map((entry, index) => ({ ...entry, pos: index }));
}

function payloadForDoc(def, item, pos) {
  const payload = { ...(item || {}), _syncPos: pos };
  if (def.sortField) payload._syncSort = sortValueFor(def, item);
  return payload;
}

function docEntryFromSnapshot(def, docSnap) {
  const raw = docSnap.data() || {};
  return {
    id: docSnap.id,
    data: stripInternal(raw),
    pos: Number.isFinite(Number(raw._syncPos)) ? Number(raw._syncPos) : 0,
  };
}

/* ----------------------------------------------------------
   Public QR menu publishing
   ---------------------------------------------------------- */
async function publishPublicTables(tables) {
  if (!Array.isArray(tables)) return;
  const validTables = tables
    .map(table => ({
      token: String(table?.token || '').replace(/[^a-z0-9]/gi, ''),
      name: String(table?.name || '').trim().slice(0, 80),
    }))
    .filter(table => /^[a-z0-9]{12,64}$/i.test(table.token) && table.name);
  const signature = JSON.stringify(validTables.map(table => [table.token, table.name]));
  if (signature === publishedTablesSignature) return;
  try {
    const colRef = collection(attachedDb, ...attachedBasePath, 'publicTables');
    const snap = await getDocs(colRef);
    const existing = new Map();
    snap.forEach(docSnap => existing.set(docSnap.id, docSnap.data() || {}));
    const currentTokens = new Set(validTables.map(table => table.token));
    for (const table of validTables) {
      const remote = existing.get(table.token);
      if (remote && remote.name === table.name) continue;
      await setDoc(doc(attachedDb, ...attachedBasePath, 'publicTables', table.token), {
        token: table.token,
        name: table.name,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    }
    for (const token of existing.keys()) {
      if (!currentTokens.has(token)) {
        await deleteDoc(doc(attachedDb, ...attachedBasePath, 'publicTables', token));
      }
    }
    publishedTablesSignature = signature;
  } catch (error) {
    dispatchSyncError('Échec de publication des QR codes de table.', error);
  }
}

function schedulePublicMenuWrite() {
  if (!attachedDb || !attachedUser || applyingRemote) return;
  clearTimeout(menuPublishTimer);
  menuPublishTimer = setTimeout(async () => {
    const productsKey = tenantKey('products_v1', attachedRestaurantId);
    const categoriesKey = tenantKey('menu_categories_v1', attachedRestaurantId);
    const settingsKey = tenantKey('settings_v1', attachedRestaurantId);
    const tablesKey = tenantKey('tables_v1', attachedRestaurantId);
    const products = parseLocalJson(productsKey, null);
    const categories = parseLocalJson(categoriesKey, []);
    const settings = parseLocalJson(settingsKey, {});
    const tables = parseLocalJson(tablesKey, null);
    await publishPublicTables(tables);
    if (!Array.isArray(products)) return;
    const publicProducts = products.map(product => ({
      id: String(product?.id || ''),
      name: String(product?.name || ''),
      price: Number(product?.price) || 0,
      cat: String(product?.cat || ''),
      color: String(product?.color || ''),
      emoji: String(product?.emoji || ''),
      stock: Math.max(0, Number(product?.stock) || 0),
      foodImage: String(product?.foodImage || ''),
    }));
    const publicSettings = {
      restaurantName: String(settings?.restaurantName || 'Restaurant'),
      vatRate: Math.min(100, Math.max(0, Number(settings?.vatRate) || 0)),
      loyalty: {
        amount: Math.max(0.01, Number(settings?.loyalty?.amount) || 10),
        points: Math.max(1, Math.floor(Number(settings?.loyalty?.points) || 1)),
        currency: 'USD',
      },
      socials: Object.fromEntries(['instagram', 'facebook', 'tiktok', 'whatsapp'].map(key => [key, String(settings?.socials?.[key] || '')])),
    };
    const tableNames = Array.isArray(tables)
      ? tables.map(table => String(table?.name || '').trim()).filter(Boolean)
      : [];
    try {
      await setDoc(doc(attachedDb, ...attachedBasePath, 'public', 'menu'), {
        products: publicProducts,
        categories: Array.isArray(categories) ? categories.map(category => ({ id: String(category?.id || ''), label: String(category?.label || '') })) : [],
        settings: publicSettings,
        tableNames,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      dispatchSyncError('Échec de publication du menu QR.', error);
    }
  }, 300);
}

/* ----------------------------------------------------------
   localStorage <-> Firestore bridge
   ---------------------------------------------------------- */
function fireStorageEvent(key, oldValue, newValue) {
  try {
    window.dispatchEvent(new StorageEvent('storage', { key, oldValue, newValue, storageArea: window.localStorage }));
  } catch (_) {
    window.dispatchEvent(new Event('storage'));
  }
}

function applyRemoteValue(key, value) {
  const oldValue = window.localStorage.getItem(key);
  if (oldValue === value) return;
  applyingRemote = true;
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } finally {
    applyingRemote = false;
  }
  fireStorageEvent(key, oldValue, value);
}

function scheduleBlobWrite(key, value) {
  if (!attachedDb || !attachedUser || applyingRemote) return;
  const state = blobStates.get(key);
  if (!state) return;
  if (state.pendingTimer) clearTimeout(state.pendingTimer);
  state.pendingTimer = setTimeout(async () => {
    state.pendingTimer = null;
    const ref = doc(attachedDb, ...attachedBasePath, 'localData', key);
    try {
      if (value === null) {
        await deleteDoc(ref);
      } else {
        await setDoc(ref, { value, updatedAt: serverTimestamp(), updatedBy: attachedUser.uid });
      }
    } catch (error) {
      dispatchSyncError('Échec de synchronisation Firebase.', error);
    }
  }, 250);
}

function queueCollectionWrite(state, docId, op) {
  if (!attachedDb || !attachedUser || applyingRemote) return;
  const previous = state.pending.get(docId);
  if (previous?.timer) clearTimeout(previous.timer);
  const entry = { ...op, timer: null };
  entry.timer = setTimeout(() => flushCollectionWrite(state, docId), 150);
  state.pending.set(docId, entry);
}

async function flushCollectionWrite(state, docId) {
  const op = state.pending.get(docId);
  if (!op) return;
  state.pending.delete(docId);
  const { def } = state;
  try {
    const ref = doc(attachedDb, ...attachedBasePath, def.path, docId);
    if (op.deleted) {
      if (def.tombstone && !isTombstoned(def, op.rawId)) return;
      await deleteDoc(ref);
    } else {
      await setDoc(ref, payloadForDoc(def, op.data, op.pos));
    }
  } catch (error) {
    dispatchSyncError('Échec de synchronisation de « ' + def.path + ' ».', error);
  }
}

function scheduleCollectionDiff(state, oldRaw, newRaw) {
  if (!attachedDb || !attachedUser || applyingRemote) return;
  const { def } = state;
  const oldList = parseList(oldRaw);
  const newList = parseList(newRaw);
  const oldById = new Map();
  oldList.forEach((item, index) => {
    const id = docIdFor(def, item);
    if (id) oldById.set(id, { item, index });
  });
  const newIds = new Set();
  newList.forEach((item, index) => {
    const id = docIdFor(def, item);
    if (!id) return;
    newIds.add(id);
    const previous = oldById.get(id);
    if (previous && previous.item && JSON.stringify(previous.item) === JSON.stringify(item)) {
      if (!def.preserveOrder || previous.index === index) return;
    }
    queueCollectionWrite(state, id, { deleted: false, data: item, pos: index, rawId: def.rawIdOf(item) });
  });
  oldById.forEach(({ item, index }, id) => {
    if (newIds.has(id)) return;
    if (def.neverDelete) return;
    queueCollectionWrite(state, id, { deleted: true, data: null, pos: index, rawId: def.rawIdOf(item) });
  });
}

function installStorageBridge() {
  if (originalSetItem) return;
  originalSetItem = Storage.prototype.setItem;
  originalRemoveItem = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (key, value) {
    const oldValue = this === window.localStorage ? this.getItem(key) : null;
    originalSetItem.call(this, key, value);
    if (this !== window.localStorage || applyingRemote) return;
    const collectionState = collectionStateByKey.get(key);
    if (collectionState) scheduleCollectionDiff(collectionState, oldValue, String(value));
    if (blobKeySet.has(key)) scheduleBlobWrite(key, String(value));
    if (menuKeySet.has(key)) schedulePublicMenuWrite();
  };
  Storage.prototype.removeItem = function (key) {
    originalRemoveItem.call(this, key);
    if (this !== window.localStorage || applyingRemote) return;
    const collectionState = collectionStateByKey.get(key);
    if (collectionState) {
      // Removing a whole store is treated as removing each list item (kept
      // harmless by `neverDelete` / tombstone guards on entities that must
      // keep server history).
      const def = collectionState.def;
      parseList(window.localStorage.getItem(collectionState.key)).forEach((item, index) => {
        const id = docIdFor(def, item);
        if (!id || def.neverDelete) return;
        queueCollectionWrite(collectionState, id, { deleted: true, data: null, pos: index, rawId: def.rawIdOf(item) });
      });
    }
    if (blobKeySet.has(key)) scheduleBlobWrite(key, null);
  };
}

function uninstallStorageBridge() {
  if (!originalSetItem) return;
  Storage.prototype.setItem = originalSetItem;
  Storage.prototype.removeItem = originalRemoveItem;
  originalSetItem = null;
  originalRemoveItem = null;
  blobStates.forEach(state => { if (state.pendingTimer) clearTimeout(state.pendingTimer); });
  blobStates.clear();
  collectionStates.forEach(state => {
    state.pending.forEach(op => { if (op?.timer) clearTimeout(op.timer); });
    state.pending.clear();
  });
  collectionStates = [];
  collectionStateByKey.clear();
  blobKeySet = new Set();
  menuKeySet = new Set();
  clearTimeout(menuPublishTimer);
  menuPublishTimer = null;
  publishedTablesSignature = null;
}

/* ----------------------------------------------------------
   Initial load + legacy blob migration
   ---------------------------------------------------------- */
async function fetchRemoteEntries(state) {
  const { def, colRef } = state;
  try {
    const snap = def.limit
      ? await getDocs(query(colRef, orderBy('_syncSort', 'desc'), limit(def.limit)))
      : await getDocs(colRef);
    const entries = [];
    snap.forEach(docSnap => entries.push(docEntryFromSnapshot(def, docSnap)));
    return entries;
  } catch (error) {
    dispatchSyncError('Lecture Firestore de « ' + def.path + ' » impossible.', error);
    return null;
  }
}

async function initializeCollection(state, legacyValue) {
  const { def, key } = state;
  if (typeof legacyValue === 'string') {
    applyRemoteValue(key, legacyValue);
  }
  const remoteEntries = await fetchRemoteEntries(state);
  const localList = parseList(window.localStorage.getItem(key));
  if (remoteEntries === null) {
    // Firestore unreachable: keep the local cache untouched.
    return false;
  }
  const mergedById = new Map();
  remoteEntries.forEach(entry => mergedById.set(entry.id, { ...entry }));
  const writes = [];
  const deletes = [];
  localList.forEach((item, index) => {
    const id = docIdFor(def, item);
    if (!id) return;
    const remote = mergedById.get(id);
    if (!remote) {
      mergedById.set(id, { id, data: item, pos: index });
      writes.push({ id, data: item, pos: index });
      return;
    }
    if (isLocalNewer(item, remote.data)) {
      mergedById.set(id, { id, data: item, pos: index });
      writes.push({ id, data: item, pos: index });
    }
  });
  mergedById.forEach((entry, id) => {
    if (def.tombstone && isTombstoned(def, def.rawIdOf(entry.data))) deletes.push(id);
  });
  deletes.forEach(id => mergedById.delete(id));
  const finalEntries = normalizeEntries(def, [...mergedById.values()], def.limit);
  const finalList = finalEntries.map(entry => entry.data);
  // Do not materialize an empty "[]" on a brand-new device: loaders rely on
  // the key being absent to seed default products/tables.
  if (finalList.length > 0 || window.localStorage.getItem(key) !== null) {
    applyRemoteValue(key, JSON.stringify(finalList));
  }
  // Persist local-only / newer items, and keep position metadata in sync for
  // order-sensitive lists (products, tables, stock, menu categories).
  const finalPosById = new Map(finalEntries.map(entry => [entry.id, entry]));
  const writeIds = new Set(writes.map(write => write.id));
  if (def.preserveOrder) {
    finalEntries.forEach(entry => {
      const remote = remoteEntries.find(item => item.id === entry.id);
      if (!remote || remote.pos !== entry.pos) writeIds.add(entry.id);
    });
  }
  try {
    for (const id of writeIds) {
      const entry = finalPosById.get(id);
      if (!entry) continue;
      await setDoc(doc(attachedDb, ...attachedBasePath, def.path, id), payloadForDoc(def, entry.data, entry.pos));
    }
    for (const id of deletes) {
      await deleteDoc(doc(attachedDb, ...attachedBasePath, def.path, id));
    }
  } catch (error) {
    dispatchSyncError('Migration des données « ' + def.path + ' » impossible.', error);
    return false;
  }
  return true;
}

function handleBlobSnapshot(snapshot) {
  let menuChanged = false;
  snapshot.docChanges().forEach(change => {
    const key = change.doc.id;
    if (!blobKeySet.has(key)) return;
    if (change.doc.metadata.hasPendingWrites) return;
    const next = change.type === 'removed' ? null : String(change.doc.data().value ?? 'null');
    const before = window.localStorage.getItem(key);
    applyRemoteValue(key, next);
    if (window.localStorage.getItem(key) !== before && menuKeySet.has(key)) menuChanged = true;
  });
  if (menuChanged) schedulePublicMenuWrite();
  window.dispatchEvent(new CustomEvent('restopilot:sync-state', { detail: { syncedAt: Date.now() } }));
}

function handleCollectionSnapshot(state, snapshot) {
  const { def, key } = state;
  let entries = [];
  snapshot.forEach(docSnap => entries.push(docEntryFromSnapshot(def, docSnap)));
  // Keep local pending writes visible so an incoming snapshot never reverts
  // an edit that has not reached the server yet.
  state.pending.forEach((op, docId) => {
    const index = entries.findIndex(entry => entry.id === docId);
    if (op.deleted) {
      if (index >= 0) entries.splice(index, 1);
      return;
    }
    const next = { id: docId, data: op.data, pos: op.pos };
    if (index >= 0) entries[index] = next;
    else entries.push(next);
  });
  entries = normalizeEntries(def, entries, def.limit);
  const nextValue = JSON.stringify(entries.map(entry => entry.data));
  const currentValue = window.localStorage.getItem(key);
  const changed = currentValue !== nextValue && (currentValue !== null || entries.length > 0);
  if (changed) applyRemoteValue(key, nextValue);
  if (changed && menuKeySet.has(key)) schedulePublicMenuWrite();
  window.dispatchEvent(new CustomEvent('restopilot:sync-state', { detail: { syncedAt: Date.now(), collection: def.path } }));
}

export async function startFirestoreSync(db, user, restaurantId = getRestaurantId()) {
  stopFirestoreSync();
  attachedDb = db;
  attachedUser = user;
  attachedRestaurantId = restaurantId || DEFAULT_RESTAURANT_ID;
  attachedBasePath = ['restaurants', attachedRestaurantId];

  blobStates = new Map();
  BLOB_KEY_NAMES.forEach(keyName => {
    const key = tenantKey(keyName, attachedRestaurantId);
    blobStates.set(key, { key, pendingTimer: null });
    blobKeySet.add(key);
  });
  MENU_KEY_NAMES.forEach(keyName => menuKeySet.add(tenantKey(keyName, attachedRestaurantId)));

  collectionStates = COLLECTION_DEFS.map(def => {
    const key = tenantKey(def.keyName, attachedRestaurantId);
    const colRef = collection(db, ...attachedBasePath, def.path);
    const state = { def, key, colRef, pending: new Map(), lastRaw: window.localStorage.getItem(key) };
    collectionStateByKey.set(key, state);
    return state;
  });

  // 1. Read legacy JSON blobs. They are applied to localStorage first so the
  //    user's existing data seeds the new per-document collections.
  const legacyValues = new Map();
  try {
    const legacySnap = await getDocs(collection(db, ...attachedBasePath, 'localData'));
    legacySnap.forEach(item => {
      const key = item.id;
      const value = typeof item.data().value === 'string' ? item.data().value : JSON.stringify(item.data().value ?? null);
      if (blobKeySet.has(key)) applyRemoteValue(key, value);
      else if (collectionStateByKey.has(key)) legacyValues.set(key, value);
    });
  } catch (error) {
    dispatchSyncError('Lecture des données de synchronisation impossible.', error);
  }

  // 2. Load every collection and migrate legacy blobs when present.
  const migratedLegacyKeys = [];
  for (const state of collectionStates) {
    const legacyValue = legacyValues.get(state.key);
    const ok = await initializeCollection(state, legacyValue);
    if (legacyValue !== undefined && ok) migratedLegacyKeys.push(state.key);
  }

  installStorageBridge();
  schedulePublicMenuWrite();

  // 3. Clean up migrated legacy blobs (best effort).
  for (const legacyKey of migratedLegacyKeys) {
    try { await deleteDoc(doc(db, ...attachedBasePath, 'localData', legacyKey)); }
    catch (error) { dispatchSyncError('Nettoyage de l’ancienne donnée « ' + legacyKey + ' » impossible.', error); }
  }

  // 4. Realtime listeners.
  const unsubscribers = [];
  unsubscribers.push(onSnapshot(collection(db, ...attachedBasePath, 'localData'), handleBlobSnapshot, error => {
    dispatchSyncError('Échec de connexion à Firestore.', error);
  }));
  collectionStates.forEach(state => {
    const { def, colRef } = state;
    const watchedRef = def.limit ? query(colRef, orderBy('_syncSort', 'desc'), limit(def.limit)) : colRef;
    const unsubscribe = onSnapshot(watchedRef, snapshot => {
      handleCollectionSnapshot(state, snapshot);
      // Keep track of the last raw local value for removeItem handling.
      state.lastRaw = window.localStorage.getItem(state.key);
    }, error => {
      dispatchSyncError('Écoute Firestore de « ' + def.path + ' » impossible.', error);
    });
    state.unsubscribe = unsubscribe;
    unsubscribers.push(unsubscribe);
  });
  stopListening = () => unsubscribers.forEach(unsubscribe => { try { unsubscribe(); } catch (_) { /* ignore */ } });
}

export function stopFirestoreSync() {
  if (stopListening) stopListening();
  stopListening = null;
  attachedDb = null;
  attachedUser = null;
  attachedBasePath = null;
  uninstallStorageBridge();
}
