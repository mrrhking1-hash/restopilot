import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanTableToken,
  createTableToken,
  isValidTableTokenFormat,
  normalizeTable,
  normalizeTables,
  sanitizeTableToken,
} from '../table-tokens.js';

test('token cleanup strips separators and caps length', () => {
  assert.equal(cleanTableToken(' ab-cd_12! '), 'abcd12');
  assert.equal(cleanTableToken('a'.repeat(100)).length, 64);
  assert.equal(cleanTableToken(null), '');
});

test('generated table tokens are 20 alphanumeric chars and unique', () => {
  const tokens = new Set(Array.from({ length: 50 }, () => createTableToken()));
  assert.equal(tokens.size, 50);
  for (const token of tokens) {
    assert.match(token, /^[a-z0-9]{20}$/);
  }
});

test('token format requires 12 to 64 alphanumeric characters', () => {
  assert.equal(isValidTableTokenFormat('short123'), false);
  assert.equal(isValidTableTokenFormat('validtoken1234'), true);
  assert.equal(sanitizeTableToken('valid-token-1234'), 'validtoken1234');
  assert.equal(sanitizeTableToken('short'), '');
  assert.equal(sanitizeTableToken('a'.repeat(80)).length, 64);
});

test('normalizeTable preserves a valid token and drops invalid ones', () => {
  const withToken = normalizeTable({ id: 'T1', name: ' Table 1 ', seats: '4', zone: 'Salle', token: 'validtoken1234' }, 0);
  assert.deepEqual(withToken, { id: 'T1', name: 'Table 1', seats: 4, zone: 'Salle', token: 'validtoken1234' });

  const invalidToken = normalizeTable({ id: 'T2', name: 'Table 2', token: 'abc' }, 1);
  assert.equal('token' in invalidToken, false);
  assert.equal(invalidToken.seats, 2);
});

test('normalizeTables always yields unique persisted tokens', () => {
  const list = [
    { id: 'T1', name: 'Table 1', token: 'validtoken1234' },
    { id: 'T2', name: 'Table 2', token: 'validtoken1234' },
    { id: 'T3', name: 'Table 3' },
  ];
  let counter = 0;
  const tables = normalizeTables(list, () => 'generatedtoken' + String(counter++).padStart(4, '0'));
  assert.equal(tables[0].token, 'validtoken1234');
  assert.equal(tables[1].token, 'generatedtoken0000');
  assert.equal(tables[2].token, 'generatedtoken0001');
  assert.equal(new Set(tables.map(table => table.token)).size, 3);
  for (const table of tables) assert.equal(isValidTableTokenFormat(table.token), true);
});
