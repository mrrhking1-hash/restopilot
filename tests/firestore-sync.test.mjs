import test from 'node:test';
import assert from 'node:assert/strict';
import { startFirestoreSync, stopFirestoreSync } from '../firestore-sync.js';
import { tenantKey } from '../tenant.js';
import * as mock from 'firebase/firestore';

class FakeStorage {
  constructor() { this.map = new Map(); }
  get length() { return this.map.size; }
  key(i) { return [...this.map.keys()][i] ?? null; }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { this.map.set(String(k), String(v)); }
  removeItem(k) { this.map.delete(k); }
  clear() { this.map.clear(); }
}

const events = [];
globalThis.Storage = FakeStorage;
globalThis.StorageEvent = class {
  constructor(type, init) { this.type = type; Object.assign(this, init); }
};
globalThis.CustomEvent = class {
  constructor(type, init) { this.type = type; this.detail = init?.detail; }
};

function installWindow(search = '') {
  const storage = new FakeStorage();
  globalThis.window = {
    location: {
      search,
      origin: 'https://example.test',
      pathname: '/restopilot/',
      href: 'https://example.test/restopilot/' + search,
    },
    localStorage: storage,
    dispatchEvent(e) { events.push(e); return true; },
    addEventListener() {},
    removeEventListener() {},
  };
  return storage;
}

const tick = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

test('new tenant: absent local data is not overwritten, writes are per document', async () => {
  mock.resetServer();
  events.length = 0;
  const storage = installWindow('');
  const db = {};
  await startFirestoreSync(db, { uid: 'admin-uid' }, 'restopilot');
  try {
    assert.equal(storage.getItem('restopilot_products_v1'), null, 'absent products key stays absent on empty server');

    storage.setItem('restopilot_products_v1', JSON.stringify([
      { id: 'p1', name: 'A', price: 1, stock: 2 },
      { id: 'p2', name: 'B', price: 2, stock: 3 },
    ]));
    storage.setItem('restopilot_orders_v1', JSON.stringify([
      { id: 'CMD-1', total: 5, status: 'new', createdAt: '2026-01-01T10:00:00.000Z' },
    ]));
    storage.setItem('restopilot_settings_v1', JSON.stringify({ restaurantName: 'X', vatRate: 10 }));
    await tick(500);
    assert.equal(mock.server.docs.has('restaurants/restopilot/products/p1'), true);
    assert.equal(mock.server.docs.has('restaurants/restopilot/products/p2'), true);
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/CMD-1'), true);
    assert.equal(mock.server.docs.has('restaurants/restopilot/localData/restopilot_settings_v1'), true);
    assert.equal(mock.server.docs.has('restaurants/restopilot/public/menu'), true);

    const writesBefore = mock.server.writes.length;
    storage.setItem('restopilot_products_v1', JSON.stringify([
      { id: 'p1', name: 'A', price: 1, stock: 1 },
      { id: 'p2', name: 'B', price: 2, stock: 3 },
    ]));
    await tick(300);
    const newWrites = mock.server.writes.slice(writesBefore).filter(w => !w.path.endsWith('/public/menu'));
    assert.equal(newWrites.length, 1);
    assert.equal(newWrites[0].path, 'restaurants/restopilot/products/p1');

    storage.setItem('restopilot_orders_v1', JSON.stringify([]));
    await tick(300);
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/CMD-1'), true, 'order removal without tombstone keeps remote history');

    storage.setItem('restopilot_orders_v1', JSON.stringify([
      { id: 'CMD-2', total: 5, status: 'new', createdAt: '2026-01-01T11:00:00.000Z' },
    ]));
    await tick(300);
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/CMD-2'), true);
    storage.setItem('restopilot_deleted_orders_v1', JSON.stringify(['CMD-2']));
    storage.setItem('restopilot_orders_v1', JSON.stringify([]));
    await tick(600);
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/CMD-2'), false, 'tombstoned order is deleted remotely');

    await mock.setDoc(mock.doc(db, 'restaurants', 'restopilot', 'orders', 'CMD-4'), {
      id: 'CMD-4',
      total: 7,
      status: 'new',
      createdAt: '2026-01-03T10:00:00.000Z',
      _syncSort: '2026-01-03T10:00:00.000Z',
    });
    await tick(300);
    const ordersLocal = JSON.parse(storage.getItem('restopilot_orders_v1') || '[]');
    assert.equal(ordersLocal[0].id, 'CMD-4');
    assert.equal(ordersLocal.some(o => o.id === 'CMD-2'), false);
    assert.equal(ordersLocal.every(o => !('_syncSort' in o) && !('_syncPos' in o)), true);
  } finally {
    stopFirestoreSync();
  }
});

test('legacy localData blobs are migrated and a second device receives collections', async () => {
  mock.resetServer();
  events.length = 0;
  let storage = installWindow('');
  const db = {};
  const legacyOrders = [
    { id: 'OLD-1', total: 12, status: 'new', createdAt: '2025-12-01T10:00:00.000Z' },
    { id: 'OLD-2', total: 8, status: 'paid', createdAt: '2025-12-02T10:00:00.000Z' },
  ];
  const legacyCustomers = [
    { phone: '+243811111111', name: 'Aline', points: 2, visits: 1, createdAt: '2025-12-01T10:00:00.000Z', updatedAt: '2025-12-01T10:00:00.000Z' },
  ];
  mock.server.docs.set('restaurants/restopilot/localData/restopilot_orders_v1', { value: JSON.stringify(legacyOrders) });
  mock.server.docs.set('restaurants/restopilot/localData/restopilot_customers_v1', { value: JSON.stringify(legacyCustomers) });
  mock.server.docs.set('restaurants/restopilot/localData/restopilot_settings_v1', { value: JSON.stringify({ restaurantName: 'Legacy', vatRate: 10 }) });

  await startFirestoreSync(db, { uid: 'admin-uid' }, 'restopilot');
  try {
    await tick(300);
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/OLD-1'), true);
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/OLD-2'), true);
    assert.equal(mock.server.docs.has('restaurants/restopilot/localData/restopilot_orders_v1'), false);
    assert.equal(mock.server.docs.has('restaurants/restopilot/localData/restopilot_customers_v1'), false);
    assert.equal(mock.server.docs.has('restaurants/restopilot/customers/c_intl_243811111111'), true);
    assert.equal(JSON.parse(storage.getItem('restopilot_settings_v1')).restaurantName, 'Legacy');
    assert.equal(JSON.parse(storage.getItem('restopilot_orders_v1')).length, 2);
  } finally {
    stopFirestoreSync();
  }

  storage = installWindow('');
  await startFirestoreSync(db, { uid: 'admin-uid' }, 'restopilot');
  try {
    await tick(300);
    const orders = JSON.parse(storage.getItem('restopilot_orders_v1') || '[]');
    assert.equal(orders.length, 2);
    assert.equal(orders[0].id, 'OLD-2');
    assert.equal(JSON.parse(storage.getItem('restopilot_customers_v1') || '[]').length, 1);
    assert.equal(storage.getItem('restopilot_products_v1'), null);
  } finally {
    stopFirestoreSync();
  }
});

test('second restaurant is isolated in Firestore paths and localStorage keys', async () => {
  mock.resetServer();
  events.length = 0;
  const storage = installWindow('?restaurant=bistro-kin');
  assert.equal(tenantKey('orders_v1'), 'restopilot_bistro-kin_orders_v1');
  const db = {};
  await startFirestoreSync(db, { uid: 'admin-uid' }, 'bistro-kin');
  try {
    storage.setItem('restopilot_bistro-kin_orders_v1', JSON.stringify([
      { id: 'K-1', total: 3, status: 'new', createdAt: '2026-02-01T10:00:00.000Z' },
    ]));
    storage.setItem('restopilot_bistro-kin_products_v1', JSON.stringify([
      { id: 'kp1', name: 'Plat', price: 4, stock: 5 },
    ]));
    storage.setItem('restopilot_bistro-kin_settings_v1', JSON.stringify({ restaurantName: 'Bistro Kin', vatRate: 16 }));
    await tick(500);
    assert.equal(mock.server.docs.has('restaurants/bistro-kin/orders/K-1'), true);
    assert.equal(mock.server.docs.has('restaurants/bistro-kin/products/kp1'), true);
    assert.equal(mock.server.docs.has('restaurants/bistro-kin/public/menu'), true);
    assert.equal(mock.server.docs.get('restaurants/bistro-kin/public/menu').settings.restaurantName, 'Bistro Kin');
    assert.equal(mock.server.docs.has('restaurants/restopilot/orders/K-1'), false);
  } finally {
    stopFirestoreSync();
  }
});

test('table tokens are published to publicTables and tableNames is exposed in public menu', async () => {
  mock.resetServer();
  events.length = 0;
  const storage = installWindow('');
  const db = {};
  await startFirestoreSync(db, { uid: 'admin-uid' }, 'restopilot');
  try {
    storage.setItem('restopilot_products_v1', JSON.stringify([{ id: 'p1', name: 'Plat', price: 5, stock: 5 }]));
    const tables = [
      { id: 'T1', name: 'Table 1', seats: 2, zone: 'Salle', token: 'tokentableone1234' },
      { id: 'T2', name: 'Table 2', seats: 4, zone: 'Terrasse', token: 'tokentabletwo5678' },
    ];
    storage.setItem('restopilot_tables_v1', JSON.stringify(tables));
    await tick(800);
    assert.equal(mock.server.docs.has('restaurants/restopilot/publicTables/tokentableone1234'), true);
    assert.equal(mock.server.docs.get('restaurants/restopilot/publicTables/tokentableone1234').name, 'Table 1');
    assert.equal(mock.server.docs.has('restaurants/restopilot/publicTables/tokentabletwo5678'), true);
    const menu = mock.server.docs.get('restaurants/restopilot/public/menu');
    assert.deepEqual(menu.tableNames, ['Table 1', 'Table 2']);

    const writesBefore = mock.server.writes.length;
    storage.setItem('restopilot_settings_v1', JSON.stringify({ restaurantName: 'X', vatRate: 10 }));
    await tick(800);
    const tableWrites = mock.server.writes.slice(writesBefore).filter(w => w.path.includes('/publicTables/'));
    assert.equal(tableWrites.length, 0, 'unchanged table tokens are not rewritten');

    storage.setItem('restopilot_tables_v1', JSON.stringify([
      { id: 'T1', name: 'Table 1 bis', seats: 2, zone: 'Salle', token: 'tokentableone1234' },
    ]));
    await tick(800);
    assert.equal(mock.server.docs.get('restaurants/restopilot/publicTables/tokentableone1234').name, 'Table 1 bis');
    assert.equal(mock.server.docs.has('restaurants/restopilot/publicTables/tokentabletwo5678'), false);
  } finally {
    stopFirestoreSync();
  }
});
