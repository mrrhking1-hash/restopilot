import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
  deleteDoc,
} from 'firebase/firestore';

const COLLECTION_PATH = ['restaurants', 'restopilot', 'localData'];
const PUBLIC_MENU_PATH = ['restaurants', 'restopilot', 'public', 'menu'];
const MENU_KEYS = new Set(['restopilot_products_v1', 'restopilot_menu_categories_v1', 'restopilot_settings_v1']);
const SYNC_KEYS = new Set([
  'restopilot_products_v1',
  'restopilot_menu_categories_v1',
  'restopilot_tables_v1',
  'restopilot_orders_v1',
  'restopilot_stock_v1',
  'restopilot_stock_categories_v1',
  'restopilot_settings_v1',
  'restopilot_qr_orders_v1',
  'restopilot_deleted_orders_v1',
  'restopilot_customers_v1',
  'restopilot_cash_v1',
  'restopilot_cash_sessions_v1',
  'restopilot_order_sequences_v1',
]);

let stopListening = null;
let attachedDb = null;
let attachedUser = null;
let applyingRemote = false;
let pendingWrites = new Map();
let originalSetItem = null;
let originalRemoveItem = null;
let menuPublishTimer = null;

function parseLocalJson(key, fallback) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || 'null');
    return value == null ? fallback : value;
  } catch (_) {
    return fallback;
  }
}

function schedulePublicMenuWrite() {
  if (!attachedDb || !attachedUser || applyingRemote) return;
  clearTimeout(menuPublishTimer);
  menuPublishTimer = setTimeout(async () => {
    const products = parseLocalJson('restopilot_products_v1', null);
    const categories = parseLocalJson('restopilot_menu_categories_v1', []);
    const settings = parseLocalJson('restopilot_settings_v1', {});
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
    try {
      await setDoc(doc(attachedDb, ...PUBLIC_MENU_PATH), {
        products: publicProducts,
        categories: Array.isArray(categories) ? categories.map(category => ({ id: String(category?.id || ''), label: String(category?.label || '') })) : [],
        settings: publicSettings,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.warn('[RestoPilot] Échec de publication du menu QR.', error);
      window.dispatchEvent(new CustomEvent('restopilot:sync-error'));
    }
  }, 300);
}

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

function scheduleWrite(key, value) {
  if (!attachedDb || !attachedUser || applyingRemote) return;
  const existing = pendingWrites.get(key);
  if (existing) clearTimeout(existing.timer);
  const timer = setTimeout(async () => {
    pendingWrites.delete(key);
    const ref = doc(attachedDb, ...COLLECTION_PATH, key);
    try {
      if (value === null) await deleteDoc(ref);
      else await setDoc(ref, { value, updatedAt: serverTimestamp(), updatedBy: attachedUser.uid });
    } catch (error) {
      console.warn('[RestoPilot] Échec de synchronisation Firebase.', error);
      window.dispatchEvent(new CustomEvent('restopilot:sync-error'));
    }
  }, 250);
  pendingWrites.set(key, { timer, value });
}

function installStorageBridge() {
  if (originalSetItem) return;
  originalSetItem = Storage.prototype.setItem;
  originalRemoveItem = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (key, value) {
    originalSetItem.call(this, key, value);
    if (this === window.localStorage && SYNC_KEYS.has(key)) scheduleWrite(key, String(value));
    if (this === window.localStorage && MENU_KEYS.has(key)) schedulePublicMenuWrite();
  };
  Storage.prototype.removeItem = function (key) {
    originalRemoveItem.call(this, key);
    if (this === window.localStorage && SYNC_KEYS.has(key)) scheduleWrite(key, null);
  };
}

function uninstallStorageBridge() {
  if (!originalSetItem) return;
  Storage.prototype.setItem = originalSetItem;
  Storage.prototype.removeItem = originalRemoveItem;
  originalSetItem = null;
  originalRemoveItem = null;
  pendingWrites.forEach(({ timer }) => clearTimeout(timer));
  pendingWrites.clear();
  clearTimeout(menuPublishTimer);
  menuPublishTimer = null;
}

export async function startFirestoreSync(db, user) {
  stopFirestoreSync();
  attachedDb = db;
  attachedUser = user;
  const collectionRef = collection(db, ...COLLECTION_PATH);
  const snapshot = await getDocs(collectionRef);
  const remoteKeys = new Set();

  snapshot.forEach((item) => {
    const key = item.id;
    if (!SYNC_KEYS.has(key)) return;
    remoteKeys.add(key);
    applyRemoteValue(key, typeof item.data().value === 'string' ? item.data().value : JSON.stringify(item.data().value ?? null));
  });

  for (const key of SYNC_KEYS) {
    if (remoteKeys.has(key)) continue;
    const localValue = window.localStorage.getItem(key);
    if (localValue !== null) {
      await setDoc(doc(db, ...COLLECTION_PATH, key), {
        value: localValue,
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      });
    }
  }

  installStorageBridge();
  schedulePublicMenuWrite();
  stopListening = onSnapshot(collectionRef, (nextSnapshot) => {
    nextSnapshot.docChanges().forEach((change) => {
      const key = change.doc.id;
      if (!SYNC_KEYS.has(key) || change.doc.metadata.hasPendingWrites) return;
      const next = change.type === 'removed' ? null : String(change.doc.data().value ?? 'null');
      applyRemoteValue(key, next);
    });
    window.dispatchEvent(new CustomEvent('restopilot:sync-state', { detail: { syncedAt: Date.now() } }));
  }, (error) => {
    console.warn('[RestoPilot] Échec de connexion à Firestore.', error);
    window.dispatchEvent(new CustomEvent('restopilot:sync-error'));
  });
}

export function stopFirestoreSync() {
  if (stopListening) stopListening();
  stopListening = null;
  attachedDb = null;
  attachedUser = null;
  uninstallStorageBridge();
}
