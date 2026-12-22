import { sanitizeTableToken } from './table-tokens.js';

/* ----------------------------------------------------------
   Incoming QR order validation
   - QR orders come from an anonymous customer: validate their
     shape and recompute line prices/totals from the restaurant
     catalog so a tampered payload never reaches the admin UI.
   - Existing line prices are preserved on edits (the price
     agreed when the order was first accepted).
   - The returned object only contains known/safe fields; any
     extra field sent by a client is dropped.
   ---------------------------------------------------------- */

const QR_ORDER_ID_PATTERN = /^[A-Za-z0-9_-]{3,48}$/;
const ALLOWED_STATUSES = ['new', 'prep', 'ready', 'paid', 'cancelled'];
const MAX_LINES = 30;
const MAX_ITEMS = 100;
const MAX_PRICE = 1000000;
const MAX_TOTAL = 10000000;

function round2(value) {
  return Math.round(value * 100) / 100;
}

export function sanitizeIncomingQrOrder(order, existingOrder = null, catalog = []) {
  if (!order || typeof order !== 'object' || Array.isArray(order)) return null;
  if (order.channel !== 'QR' && order.source !== 'qr-menu') return null;
  const id = String(order.id || '').trim();
  if (!QR_ORDER_ID_PATTERN.test(id)) return null;
  const table = String(order.table || '').trim().slice(0, 80);
  if (!table) return null;
  const rawLines = Array.isArray(order.lines) ? order.lines : [];
  if (!rawLines.length || rawLines.length > MAX_LINES) return null;

  const products = Array.isArray(catalog) ? catalog : [];
  const existingPriceByName = new Map();
  if (existingOrder && Array.isArray(existingOrder.lines)) {
    existingOrder.lines.forEach(line => {
      const name = String(line?.name || '').trim().toLowerCase();
      const price = Number(line?.price);
      if (name && Number.isFinite(price) && price >= 0 && price <= MAX_PRICE) existingPriceByName.set(name, price);
    });
  }

  const lines = [];
  for (const rawLine of rawLines) {
    if (!rawLine || typeof rawLine !== 'object') return null;
    const name = String(rawLine.name || '').trim().slice(0, 120);
    const qty = Number(rawLine.qty);
    const sentPrice = Number(rawLine.price);
    if (!name || !Number.isInteger(qty) || qty < 1 || qty > MAX_ITEMS) return null;
    if (!Number.isFinite(sentPrice) || sentPrice < 0 || sentPrice > MAX_PRICE) return null;
    const productId = String(rawLine.id || rawLine.productId || '').trim().slice(0, 80);
    const catalogProduct = (productId && products.find(product => product.id === productId))
      || products.find(product => String(product.name || '').trim().toLowerCase() === name.toLowerCase());
    let price = sentPrice;
    if (existingPriceByName.has(name.toLowerCase())) price = existingPriceByName.get(name.toLowerCase());
    else if (catalogProduct && Number.isFinite(Number(catalogProduct.price)) && Number(catalogProduct.price) >= 0) {
      price = Number(catalogProduct.price);
    }
    lines.push({ ...(productId ? { id: productId } : {}), name, qty, price: round2(price) });
  }

  const items = lines.reduce((sum, line) => sum + line.qty, 0);
  if (items < 1 || items > MAX_ITEMS) return null;
  const total = round2(lines.reduce((sum, line) => sum + line.qty * line.price, 0));
  if (!Number.isFinite(total) || total < 0 || total > MAX_TOTAL) return null;

  const customer = order.customer && typeof order.customer === 'object' ? order.customer : {};
  const customerName = String(customer.name || '').trim().slice(0, 80);
  const customerPhone = String(customer.phone || '').trim().slice(0, 24);
  if (customerName.length < 2 || customerPhone.length < 8) return null;

  const status = ALLOWED_STATUSES.includes(order.status) ? order.status : 'new';
  const createdAt = String(order.createdAt || new Date().toISOString()).slice(0, 40);
  const updatedAt = String(order.updatedAt || createdAt).slice(0, 40);
  const vatRate = Number(order.vatRate);
  const pointsEarned = Number(order.pointsEarned);
  const tableToken = sanitizeTableToken(order.tableToken);
  const clientUid = typeof order.clientUid === 'string' ? order.clientUid.slice(0, 128) : '';

  return {
    id,
    table,
    items,
    total,
    status,
    time: String(order.time || '').slice(0, 16),
    channel: 'QR',
    note: String(order.note || '').slice(0, 100),
    vatRate: Number.isFinite(vatRate) ? Math.min(100, Math.max(0, vatRate)) : 0,
    lines,
    createdAt,
    updatedAt,
    source: 'qr-menu',
    customer: { name: customerName, phone: customerPhone },
    pointsEarned: Number.isFinite(pointsEarned) && pointsEarned >= 0 ? pointsEarned : 0,
    ...(tableToken ? { tableToken } : {}),
    ...(clientUid ? { clientUid } : {}),
  };
}
