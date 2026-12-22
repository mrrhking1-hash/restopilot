import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_RESTAURANT_ID,
  getRestaurantId,
  memberEmailKey,
  restaurantCollectionSegments,
  sanitizeRestaurantId,
  setRestaurantId,
  tenantKey,
} from '../tenant.js';

class FakeStorage {
  constructor(initial = {}) {
    this.map = new Map(Object.entries(initial));
  }
  getItem(key) { return this.map.has(key) ? this.map.get(key) : null; }
  setItem(key, value) { this.map.set(String(key), String(value)); }
  removeItem(key) { this.map.delete(key); }
  clear() { this.map.clear(); }
}

function installWindow(search = '', initialStorage = {}) {
  const storage = new FakeStorage(initialStorage);
  globalThis.window = {
    location: { search, origin: 'https://example.test', pathname: '/restopilot/', href: 'https://example.test/restopilot/' + search },
    localStorage: storage,
  };
  return storage;
}

test('sanitizeRestaurantId normalizes slugs and rejects empty input', () => {
  assert.equal(sanitizeRestaurantId('  Bistro Kin!  '), 'bistro-kin');
  assert.equal(sanitizeRestaurantId('---'), '');
  assert.equal(sanitizeRestaurantId(null), '');
  assert.equal(sanitizeRestaurantId('a'.repeat(80)).length, 48);
});

test('restaurant id comes from URL, persists, then falls back to storage or default', () => {
  const storage = installWindow('?restaurant=bistro-kin');
  assert.equal(getRestaurantId(), 'bistro-kin');
  assert.equal(storage.getItem('restopilot_restaurant_id'), 'bistro-kin');

  installWindow('', { restopilot_restaurant_id: 'bistro-kin' });
  assert.equal(getRestaurantId(), 'bistro-kin');

  installWindow('');
  assert.equal(getRestaurantId(), DEFAULT_RESTAURANT_ID);
});

test('setRestaurantId stores sanitized slug and falls back to default', () => {
  const storage = installWindow('');
  assert.equal(setRestaurantId('Chez Marie'), 'chez-marie');
  assert.equal(storage.getItem('restopilot_restaurant_id'), 'chez-marie');
  assert.equal(setRestaurantId('!!!'), DEFAULT_RESTAURANT_ID);
});

test('tenantKey keeps historical keys for default restaurant and scopes others', () => {
  installWindow('');
  assert.equal(tenantKey('orders_v1'), 'restopilot_orders_v1');
  assert.equal(tenantKey('orders_v1', 'bistro-kin'), 'restopilot_bistro-kin_orders_v1');
  assert.notEqual(tenantKey('orders_v1', 'resto-a'), tenantKey('orders_v1', 'resto-b'));
  assert.equal(tenantKey('orders_v1', 'Bistro Kin!'), 'restopilot_bistro-kin_orders_v1');
});

test('restaurantCollectionSegments returns Firestore tenant segments', () => {
  assert.deepEqual(restaurantCollectionSegments('Bistro Kin!'), ['restaurants', 'bistro-kin']);
  assert.deepEqual(restaurantCollectionSegments(''), ['restaurants', 'restopilot']);
});

test('memberEmailKey trims and lowercases emails', () => {
  assert.equal(memberEmailKey('  Gerant@Resto.CD '), 'gerant@resto.cd');
  assert.equal(memberEmailKey(null), '');
});
