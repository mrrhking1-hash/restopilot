/* ----------------------------------------------------------
   Table QR tokens
   - Each table gets an unguessable token included in its QR URL
     (`?menu=1&restaurant=…&table=…&t=<token>`) and published in
     `restaurants/{rid}/publicTables/{token}`.
   - Kept in its own module so the normalization rules can be
     unit-tested and reused by the QR order validator.
   ---------------------------------------------------------- */

export const TABLE_TOKEN_MIN_LENGTH = 12;
export const TABLE_TOKEN_MAX_LENGTH = 64;
export const TABLE_TOKEN_LENGTH = 20;

export function cleanTableToken(value) {
  return String(value == null ? '' : value)
    .replace(/[^a-z0-9]/gi, '')
    .slice(0, TABLE_TOKEN_MAX_LENGTH);
}

export function isValidTableTokenFormat(value) {
  const token = cleanTableToken(value);
  return token.length >= TABLE_TOKEN_MIN_LENGTH && token.length <= TABLE_TOKEN_MAX_LENGTH;
}

export function sanitizeTableToken(value) {
  const token = cleanTableToken(value);
  return isValidTableTokenFormat(token) ? token : '';
}

export function createTableToken() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(12);
      crypto.getRandomValues(bytes);
      return Array.from(bytes, value => value.toString(36).padStart(2, '0')).join('').slice(0, TABLE_TOKEN_LENGTH);
    }
  } catch (_) {
    // Fall through to the Math.random fallback below.
  }
  let token = '';
  while (token.length < TABLE_TOKEN_LENGTH) {
    token += Math.random().toString(36).slice(2);
  }
  return token.slice(0, TABLE_TOKEN_LENGTH);
}

export function normalizeTable(table, index = 0) {
  const raw = table && typeof table === 'object' ? table : {};
  const seatsNum = Math.floor(Number(raw.seats));
  const fallbackName = 'Table ' + (index + 1);
  const token = sanitizeTableToken(raw.token);
  return {
    id: String(raw.id || ('T' + (index + 1) + '_' + Math.random().toString(36).slice(2, 7))),
    name: String(raw.name || fallbackName).trim() || fallbackName,
    seats: Number.isFinite(seatsNum) && seatsNum > 0 ? seatsNum : 2,
    zone: String(raw.zone || raw.info || '').trim(),
    ...(token ? { token } : {}),
  };
}

export function normalizeTables(list, tokenFactory = createTableToken) {
  const source = Array.isArray(list) ? list : [];
  const used = new Set();
  return source.map((table, index) => {
    const normalized = normalizeTable(table, index);
    let token = normalized.token && !used.has(normalized.token) ? normalized.token : tokenFactory();
    let attempts = 0;
    while (used.has(token) && attempts < 20) {
      token = tokenFactory();
      attempts += 1;
    }
    used.add(token);
    return { ...normalized, token };
  });
}
