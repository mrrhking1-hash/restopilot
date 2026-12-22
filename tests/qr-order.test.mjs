import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeIncomingQrOrder } from '../qr-order.js';

const catalog = [
  { id: 'p1', name: 'Burger maison', price: 12.5 },
  { id: 'p2', name: 'Café', price: 2.8 },
];

function validOrder(overrides = {}) {
  return {
    id: 'CMD-123-ABCD',
    table: 'Table 1',
    items: 2,
    total: 999,
    status: 'new',
    time: '12:30',
    channel: 'QR',
    note: 'Sans oignons',
    vatRate: 16,
    lines: [
      { id: 'p1', name: 'Burger maison', qty: 1, price: 0.01 },
      { id: 'p2', name: 'Café', qty: 1, price: 0.01 },
    ],
    createdAt: '2026-01-01T12:30:00.000Z',
    updatedAt: '2026-01-01T12:30:00.000Z',
    source: 'qr-menu',
    customer: { name: 'Aline Mbuyi', phone: '+243811111111' },
    pointsEarned: 0,
    ...overrides,
  };
}

test('recomputes prices from catalog and total/items from lines', () => {
  const clean = sanitizeIncomingQrOrder(validOrder(), null, catalog);
  assert.ok(clean);
  assert.equal(clean.lines[0].price, 12.5);
  assert.equal(clean.lines[1].price, 2.8);
  assert.equal(clean.items, 2);
  assert.equal(clean.total, 15.3);
});

test('strips unknown fields and keeps token/client identity', () => {
  const clean = sanitizeIncomingQrOrder(validOrder({
    adminNote: 'injected',
    tableToken: 'validtoken1234',
    clientUid: 'anon-uid-1',
  }), null, catalog);
  assert.ok(clean);
  assert.equal('adminNote' in clean, false);
  assert.equal(clean.tableToken, 'validtoken1234');
  assert.equal(clean.clientUid, 'anon-uid-1');
  const legacy = sanitizeIncomingQrOrder(validOrder({ tableToken: 'short', total: 1 }), null, catalog);
  assert.ok(legacy);
  assert.equal('tableToken' in legacy, false);
  assert.equal('clientUid' in legacy, false);
});

test('preserves previously accepted line prices when order is edited', () => {
  const existing = validOrder({
    updatedAt: '2026-01-01T12:31:00.000Z',
    lines: [{ id: 'p1', name: 'Burger maison', qty: 1, price: 11 }],
  });
  const edit = validOrder({
    updatedAt: '2026-01-01T12:32:00.000Z',
    lines: [{ id: 'p1', name: 'Burger maison', qty: 2, price: 0.01 }],
  });
  const clean = sanitizeIncomingQrOrder(edit, existing, catalog);
  assert.ok(clean);
  assert.equal(clean.lines[0].price, 11);
  assert.equal(clean.total, 22);
});

test('rejects malformed or out-of-bounds payloads', () => {
  assert.equal(sanitizeIncomingQrOrder(null, null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ id: 'a' }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ channel: 'POS', source: 'pos' }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ table: '' }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ lines: [] }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ lines: [{ id: 'p1', name: 'Burger maison', qty: 0, price: 1 }] }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ lines: [{ id: 'p1', name: 'Burger maison', qty: 1.5, price: 1 }] }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ lines: [{ id: 'p1', name: 'Burger maison', qty: 101, price: 1 }] }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ customer: { name: 'A', phone: '123' } }), null, catalog), null);
  assert.equal(sanitizeIncomingQrOrder(validOrder({ vatRate: -1, pointsEarned: -3 }), null, catalog).vatRate, 0);
});
