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
