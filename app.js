import React, { useState, useEffect, useRef, useCallback, useMemo, useId, createContext, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import htm from 'htm';
import QRCode from 'qrcode';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInAnonymously, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, doc, onSnapshot, setDoc, deleteDoc, serverTimestamp, getDoc, getDocs } from 'firebase/firestore';
import { ADMIN_EMAIL, ADMIN_UID, auth, db, qrAuth, qrDb } from './firebase-client.js';
import { startFirestoreSync, stopFirestoreSync } from './firestore-sync.js';
import { DEFAULT_RESTAURANT_ID, getRestaurantId, memberEmailKey, tenantKey } from './tenant.js';
import { cleanTableToken, createTableToken, normalizeTables } from './table-tokens.js';
import { sanitizeIncomingQrOrder } from './qr-order.js';
import {
  LayoutDashboard, ShoppingCart, UtensilsCrossed, Package, Table2, QrCode,
  BarChart3, Settings, Bell, Search, Plus, Minus, Trash2, X, Menu,
  ChevronRight, Store, Users, Clock, TrendingUp,
  ArrowUpRight, ArrowDownRight, CreditCard, Banknote, Smartphone, Receipt, Printer,
  RefreshCw, CheckCircle2, AlertCircle, ChefHat,
  Calendar, Eye, Edit2, Check, XCircle, Download,
  ClipboardList, Wallet, Box, UserCircle, HelpCircle, ChevronLeft,
  CircleDollarSign, Utensils, Globe, Info, Gift, Landmark, Volume2, LogOut
} from 'lucide-react';

const html = htm.bind(React.createElement);

/* ----------------------------------------------------------
   Accessible in-app dialogs (no native browser modals)
   ---------------------------------------------------------- */
const DialogContext = createContext(null);

function useDialog() {
  const context = useContext(DialogContext);
  if (!context) {
    return {
      confirm: async () => false,
      alert: async () => {},
      form: async () => null,
    };
  }
  return context;
}

function getDialogFocusable(root) {
  if (!root) return [];
  return Array.from(root.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  ));
}

function DialogView({ dialog, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descId = useId();
  const [values, setValues] = useState({});
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCancel = useCallback(() => {
    if (!dialog) return;
    if (dialog.type === 'confirm') onClose(false);
    else if (dialog.type === 'form') onClose(null);
    else onClose(true);
  }, [dialog, onClose]);

  useEffect(() => {
    if (!dialog) return undefined;
    const options = dialog.options || {};
    const initialValues = {};
    (options.fields || []).forEach(field => {
      initialValues[field.name] = String(field.value ?? '');
    });
    setValues(initialValues);
    setError('');
    setCopied(false);
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const root = dialogRef.current;
      if (!root) return;
      const target = root.querySelector('[data-dialog-autofocus]') || getDialogFocusable(root)[0];
      if (target && typeof target.focus === 'function') {
        target.focus();
        if (target.tagName === 'INPUT' && target.select && target.type !== 'checkbox') target.select();
      }
    }, 0);

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCancel();
        return;
      }
      if (event.key !== 'Tab') return;
      const root = dialogRef.current;
      const focusables = getDialogFocusable(root);
      if (!focusables.length) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    };
  }, [dialog, handleCancel]);

  if (!dialog) return null;
  const options = dialog.options || {};
  const tone = options.tone === 'danger' ? 'danger' : 'default';
  const title = options.title || (dialog.type === 'confirm' ? 'Confirmer l’action' : dialog.type === 'form' ? 'Saisie' : 'Information');
  const confirmLabel = options.confirmLabel || (dialog.type === 'confirm' ? 'Confirmer' : dialog.type === 'form' ? 'Valider' : 'OK');
  const cancelLabel = options.cancelLabel || 'Annuler';
  const fields = dialog.type === 'form' ? (options.fields || []) : [];
  const hasCancel = dialog.type !== 'alert';

  const handleSubmit = event => {
    event.preventDefault();
    if (dialog.type === 'confirm') {
      onClose(true);
      return;
    }
    if (dialog.type === 'alert') {
      onClose(true);
      return;
    }
    const next = {};
    for (const field of fields) {
      const raw = String(values[field.name] ?? '');
      const value = field.trim === false ? raw : raw.trim();
      if (field.required && !value) {
        setError('Veuillez renseigner « ' + (field.label || field.name) + ' ».');
        const input = dialogRef.current?.querySelector('[name="' + field.name + '"]');
        if (input && typeof input.focus === 'function') input.focus();
        return;
      }
      next[field.name] = value;
    }
    setError('');
    onClose(next);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(options.code);
      setCopied(true);
    } catch (err) {
      const input = dialogRef.current?.querySelector('.dialog-code-input');
      if (input && typeof input.select === 'function') input.select();
    }
  };

  return html`
    <div className="dialog-backdrop" onMouseDown=${event => { if (event.target === event.currentTarget) handleCancel(); }}>
      <section
        className="dialog-card"
        ref=${dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby=${titleId}
        aria-describedby=${options.message ? descId : undefined}
      >
        <div className="dialog-head">
          <div className=${'dialog-icon tone-' + tone} aria-hidden="true">
            <${Icon} icon=${tone === 'danger' ? AlertCircle : Info} size=${20} />
          </div>
          <h2 className="dialog-title" id=${titleId}>${title}</h2>
          <button type="button" className="icon-btn dialog-close" onClick=${handleCancel} aria-label="Fermer">
            <${Icon} icon=${X} size=${20} />
          </button>
        </div>
        ${options.message ? html`<p className="dialog-message" id=${descId}>${options.message}</p>` : null}
        <form className="dialog-form" onSubmit=${handleSubmit} noValidate=${fields.length > 0}>
          ${fields.length ? html`
            <div className="dialog-fields">
              ${fields.map((field, index) => {
                const fieldId = titleId + '-field-' + field.name;
                return html`
                  <div className="dialog-field" key=${field.name}>
                    <label htmlFor=${fieldId}>${field.label || field.name}</label>
                    <input
                      id=${fieldId}
                      name=${field.name}
                      type=${field.type || 'text'}
                      className="input"
                      value=${values[field.name] ?? ''}
                      placeholder=${field.placeholder || undefined}
                      autoComplete=${field.autoComplete || 'off'}
                      inputMode=${field.inputMode || undefined}
                      readOnly=${!!field.readOnly}
                      data-dialog-autofocus=${field.autofocus || index === 0 ? 'true' : undefined}
                      onInput=${event => setValues(current => ({ ...current, [field.name]: event.target.value }))}
                    />
                  </div>
                `;
              })}
              ${error ? html`<p className="form-error" role="alert">${error}</p>` : null}
            </div>
          ` : null}
          ${options.code ? html`
            <input
              className="input dialog-code-input"
              readOnly
              value=${options.code}
              aria-label="Lien à copier"
              onFocus=${event => event.target.select()}
            />
          ` : null}
          <div className="dialog-actions">
            ${hasCancel ? html`
              <button
                type="button"
                className="btn btn-secondary"
                onClick=${handleCancel}
                data-dialog-autofocus=${!fields.length && dialog.type !== 'alert' ? 'true' : undefined}
              >${cancelLabel}</button>
            ` : null}
            ${options.code ? html`
              <button type="button" className="btn btn-secondary" onClick=${handleCopyCode}>
                ${copied ? 'Lien copié' : 'Copier le lien'}
              </button>
            ` : null}
            <button
              type="submit"
              className=${'btn ' + (tone === 'danger' ? 'btn-danger' : 'btn-primary')}
              data-dialog-autofocus=${dialog.type === 'alert' ? 'true' : undefined}
            >${confirmLabel}</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function DialogProvider({ children }) {
  const [dialog, setDialog] = useState(null);
  const resolverRef = useRef(null);
  const seqRef = useRef(0);

  const open = useCallback((type, options) => new Promise(resolve => {
    if (resolverRef.current) {
      const pending = resolverRef.current;
      resolverRef.current = null;
      pending.resolve(type === 'confirm' ? false : null);
    }
    seqRef.current += 1;
    resolverRef.current = { resolve };
    const normalized = typeof options === 'string' ? { message: options } : (options || {});
    setDialog({ id: seqRef.current, type, options: normalized });
  }), []);

  const close = useCallback(result => {
    const pending = resolverRef.current;
    resolverRef.current = null;
    setDialog(null);
    if (pending) pending.resolve(result);
  }, []);

  const api = useMemo(() => ({
    confirm: options => open('confirm', options).then(value => value === true),
    alert: options => open('alert', options).then(() => undefined),
    form: options => open('form', options),
  }), [open]);

  return html`
    <${DialogContext.Provider} value=${api}>
      ${children}
      <${DialogView} dialog=${dialog} onClose=${close} />
    <//>
  `;
}

/* ----------------------------------------------------------
   Icon system (uniform SVG wrapper)
   - Single source: Lucide React (outline, consistent stroke)
   - Sizes: 18 / 20 / 24
   - Stroke: 1.75 (default), configurable
   ---------------------------------------------------------- */
function Icon({ icon: LucideIcon, size = 20, stroke = 1.75, className = '', label, ...rest }) {
  if (!LucideIcon) return null;
  const ariaHidden = label ? undefined : true;
  return html`
    <${LucideIcon}
      size=${size}
      strokeWidth=${stroke}
      className=${'icon ' + className}
      aria-hidden=${ariaHidden}
      aria-label=${label || undefined}
      role=${label ? 'img' : undefined}
      ...${rest}
    />
  `;
}

function RestaurantTableIcon({ size = 20, strokeWidth = 1.75, className = '', ...rest }) {
  return html`
    <svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth=${strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      className=${className} ...${rest}>
      <path d="M5.5 8.5h13l-1 2H6.5l-1-2Z" />
      <path d="m7.5 10.5-1 9m10-9 1 9" />
      <path d="M2.5 6.5v6h2.8V9.2m-2.8 3.3h3.3v2m-3.3-2v6.8m2.8-4.8v4.8" />
      <path d="M21.5 6.5v6h-2.8V9.2m2.8 3.3h-3.3v2m3.3-2v6.8m-2.8-4.8v4.8" />
    </svg>
  `;
}

/* ----------------------------------------------------------
   Mock data (simulates backend)
   ---------------------------------------------------------- */
const CATEGORIES = [
  { id: 'all', label: 'Tout', icon: Utensils },
  { id: 'entrees', label: 'Entrées', icon: UtensilsCrossed },
  { id: 'plats', label: 'Plats', icon: ChefHat },
  { id: 'desserts', label: 'Desserts', icon: Box },
  { id: 'boissons', label: 'Boissons', icon: CircleDollarSign },
];

const DEFAULT_PRODUCTS = [
  { id: 'p1', name: 'Salade César', price: 9.50, cat: 'entrees', color: '#e8f1ec', emoji: '🥗', stock: 24, foodImage: 'salade-cesar.jpg' },
  { id: 'p2', name: 'Soupe du jour', price: 7.00, cat: 'entrees', color: '#fbf3e6', emoji: '🥣', stock: 18, foodImage: 'soupe-du-jour.jpg' },
  { id: 'p3', name: 'Bruschetta', price: 8.50, cat: 'entrees', color: '#fceeee', emoji: '🍞', stock: 15, foodImage: 'bruschetta.jpg' },
  { id: 'p4', name: 'Burger maison', price: 14.90, cat: 'plats', color: '#f6efe8', emoji: '🍔', stock: 30, foodImage: 'burger-maison.jpg' },
  { id: 'p5', name: 'Poulet rôti', price: 16.50, cat: 'plats', color: '#fbf3e6', emoji: '🍗', stock: 12, foodImage: 'poulet-roti.jpg' },
  { id: 'p6', name: 'Pâtes carbonara', price: 13.90, cat: 'plats', color: '#f5f3ea', emoji: '🍝', stock: 20, foodImage: 'pates-carbonara.jpg' },
  { id: 'p7', name: 'Saumon grillé', price: 18.90, cat: 'plats', color: '#edf4fb', emoji: '🐟', stock: 8, foodImage: 'saumon-grille.jpg' },
  { id: 'p8', name: 'Pizza Margherita', price: 12.50, cat: 'plats', color: '#fdeeee', emoji: '🍕', stock: 25, foodImage: 'pizza-margherita.jpg' },
  { id: 'p9', name: 'Tiramisu', price: 7.50, cat: 'desserts', color: '#f6efe8', emoji: '🍰', stock: 14, foodImage: 'tiramisu.jpg' },
  { id: 'p10', name: 'Crème brûlée', price: 7.00, cat: 'desserts', color: '#fbf5e6', emoji: '🍮', stock: 10, foodImage: 'creme-brulee.jpg' },
  { id: 'p11', name: 'Citronnade', price: 4.50, cat: 'boissons', color: '#fbf8e6', emoji: '🍋', stock: 40, foodImage: 'citronnade.jpg' },
  { id: 'p12', name: 'Café', price: 2.80, cat: 'boissons', color: '#f3eeea', emoji: '☕', stock: 99, foodImage: 'cafe.jpg' },
];
const PRODUCTS_KEY = tenantKey('products_v1');
const MENU_CATEGORIES_KEY = tenantKey('menu_categories_v1');
const INVENTORY_APPLIED_KEY = tenantKey('inventory_applied_v1');
const INVENTORY_MIGRATION_KEY = tenantKey('inventory_tracking_migration_v1');
function loadProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    const list = raw ? JSON.parse(raw) : null;
    if (Array.isArray(list)) {
      const seedImages = new Map(DEFAULT_PRODUCTS.map(seed => [seed.id, seed.foodImage]));
      return list.map(p => ({ ...p, foodImage: p.foodImage || seedImages.get(p.id), price: Number(p.price) || 0, stock: Math.max(0, Number(p.stock) || 0) }));
    }
  } catch (e) { reportAppError('Chargement des produits impossible, utilisation des produits par défaut.', e); }
  return DEFAULT_PRODUCTS.map(p => ({ ...p }));
}
function saveProducts(list) { localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list || [])); }

function menuCategoryId(label) {
  const slug = String(label || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return 'menu_' + (slug || 'categorie');
}

function loadMenuCategories(products = loadProducts(), remoteCategories = null) {
  let saved = [];
  try {
    const parsed = Array.isArray(remoteCategories) ? remoteCategories : JSON.parse(localStorage.getItem(MENU_CATEGORIES_KEY) || '[]');
    if (Array.isArray(parsed)) saved = parsed.filter(item => item && item.id && item.label);
  } catch (e) { reportAppError('Chargement des catégories menu impossible, fallback sur les catégories par défaut.', e); }
  const categories = [...CATEGORIES.filter(category => category.id !== 'all'), ...saved];
  const byId = new Map();
  const labels = new Set();
  categories.forEach(category => {
    const id = String(category.id);
    const label = String(category.label || '').trim();
    const normalized = label.toLocaleLowerCase('fr');
    if (!id || !label || byId.has(id) || labels.has(normalized)) return;
    byId.set(id, { id, label, icon: category.icon || Utensils });
    labels.add(normalized);
  });
  (products || []).forEach(product => {
    const id = String(product.cat || '').trim();
    if (!id || byId.has(id)) return;
    const label = id.replace(/[_-]+/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
    const normalized = label.toLocaleLowerCase('fr');
    if (labels.has(normalized)) return;
    byId.set(id, { id, label, icon: Utensils });
    labels.add(normalized);
  });
  return [{ id: 'all', label: 'Tout', icon: Utensils }, ...byId.values()];
}

function saveMenuCategories(categories) {
  const builtinIds = new Set(CATEGORIES.map(category => category.id));
  const custom = (categories || []).filter(category => category.id !== 'all' && !builtinIds.has(category.id)).map(({ id, label }) => ({ id, label }));
  localStorage.setItem(MENU_CATEGORIES_KEY, JSON.stringify(custom));
}
let PRODUCTS = loadProducts();
function applyInventoryDeltaToProducts(products = [], newLines = [], oldLines = []) {
  const quantityByName = lines => (Array.isArray(lines) ? lines : []).reduce((map, line) => {
    const key = String(line.name || '').trim().toLowerCase();
    map.set(key, (map.get(key) || 0) + (Number(line.qty) || 0));
    return map;
  }, new Map());
  const nextQty = quantityByName(newLines), prevQty = quantityByName(oldLines);
  return (Array.isArray(products) ? products : []).map(p => {
    const key = String(p.name || '').trim().toLowerCase();
    const delta = (nextQty.get(key) || 0) - (prevQty.get(key) || 0);
    return delta ? { ...p, stock: Math.max(0, Number(p.stock || 0) - delta) } : p;
  });
}
function applyInventoryDelta(newLines = [], oldLines = []) {
  PRODUCTS = applyInventoryDeltaToProducts(PRODUCTS, newLines, oldLines);
  saveProducts(PRODUCTS);
  return PRODUCTS;
}

function inventoryVersion(order) {
  return String(order?.updatedAt || order?.createdAt || '');
}

function loadInventoryAppliedVersions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(INVENTORY_APPLIED_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).map(([id, versions]) => [
      id,
      Array.isArray(versions) ? versions.filter(Boolean).map(String).slice(-20) : []
    ]));
  } catch (e) {
    reportAppError('Chargement du suivi d’inventaire QR impossible.', e);
    return {};
  }
}

function hasInventoryBeenApplied(order) {
  if (!order?.id) return false;
  const version = inventoryVersion(order);
  if (!version) return false;
  // The version marker can travel with synced orders; it must match the current
  // revision so that a later client edit still applies its stock delta.
  const syncedVersion = String(order.inventoryAppliedVersion || '');
  if (syncedVersion && syncedVersion === version) return true;
  const localCopy = loadQrOrders().find(item => item?.id === order.id)
    || loadOrders().find(item => item?.id === order.id);
  if (String(localCopy?.inventoryAppliedVersion || '') === version) return true;
  return (loadInventoryAppliedVersions()[order.id] || []).includes(version);
}

function withInventoryApplied(order) {
  if (!order) return order;
  const version = inventoryVersion(order);
  if (!version || order.inventoryAppliedVersion === version) return order;
  return { ...order, inventoryAppliedVersion: version };
}

function markInventoryApplied(order) {
  if (!order?.id) return;
  const version = inventoryVersion(order);
  if (!version) return;
  try {
    const map = loadInventoryAppliedVersions();
    const versions = Array.isArray(map[order.id]) ? map[order.id] : [];
    if (!versions.includes(version)) versions.push(version);
    map[order.id] = versions.slice(-20);
    const ids = Object.keys(map);
    ids.slice(0, Math.max(0, ids.length - 300)).forEach(id => delete map[id]);
    localStorage.setItem(INVENTORY_APPLIED_KEY, JSON.stringify(map));
  } catch (e) {
    reportAppError('Sauvegarde du suivi d’inventaire QR impossible.', e);
  }
}

function migrateInventoryTracking() {
  if (localStorage.getItem(INVENTORY_MIGRATION_KEY)) return;
  try {
    loadQrOrders().filter(isQrMenuOrder).forEach(markInventoryApplied);
    loadOrders().filter(isQrMenuOrder).forEach(markInventoryApplied);
    localStorage.setItem(INVENTORY_MIGRATION_KEY, '1');
  } catch (e) {
    reportAppError('Migration du suivi d’inventaire QR impossible.', e);
  }
}

const DEFAULT_TABLES = [
  { id: 'T1', name: 'Table 1', seats: 2, zone: 'Salle' },
  { id: 'T2', name: 'Table 2', seats: 4, zone: 'Salle' },
  { id: 'T3', name: 'Table 3', seats: 2, zone: 'Salle' },
  { id: 'T4', name: 'Table 4', seats: 4, zone: 'Salle' },
  { id: 'T5', name: 'Table 5', seats: 6, zone: 'Terrasse' },
  { id: 'T6', name: 'Table 6', seats: 2, zone: 'Terrasse' },
];
const TABLES_KEY = tenantKey('tables_v1');
const ORDERS_KEY = tenantKey('orders_v1');
const ORDER_HISTORY_LIMIT = 500;
const QR_ORDER_HISTORY_LIMIT = 80;
const STOCK_KEY = tenantKey('stock_v1');
const STOCK_CATEGORIES_KEY = tenantKey('stock_categories_v1');
const PREFS_KEY = tenantKey('preferences_v1');
function nextTableName(existingTables) {
  const tables = Array.isArray(existingTables) ? existingTables : [];
  const used = new Set(tables.map(t => String(t.name || '').trim().toLowerCase()).filter(Boolean));
  let maxNum = 0;
  tables.forEach(t => {
    const m = String(t.name || '').match(/(?:table|tbl)\s*(\d+)$/i) || String(t.name || '').match(/(\d+)/);
    if (m) maxNum = Math.max(maxNum, Number(m[1]) || 0);
  });
  let n = Math.max(maxNum + 1, tables.length + 1, 1);
  let candidate = 'Table ' + n;
  while (used.has(candidate.toLowerCase())) { n += 1; candidate = 'Table ' + n; }
  return candidate;
}
function loadTables() {
  try {
    const raw = localStorage.getItem(TABLES_KEY);
    if (raw !== null) {
      const list = JSON.parse(raw);
      if (Array.isArray(list)) {
        const normalized = normalizeTables(list);
        const needsTokenPersist = list.some((table, index) => {
          const token = typeof table?.token === 'string' ? table.token.replace(/[^a-z0-9]/gi, '') : '';
          return !normalized[index] || normalized[index].token !== token;
        });
        if (needsTokenPersist) {
          try { localStorage.setItem(TABLES_KEY, JSON.stringify(normalized)); } catch (_) { /* ignore */ }
        }
        return normalized;
      }
    }
    return normalizeTables(DEFAULT_TABLES);
  } catch (e) {
    reportAppError('Chargement des tables impossible, utilisation des tables par défaut.', e);
    return normalizeTables(DEFAULT_TABLES);
  }
}
function saveTables(list) { localStorage.setItem(TABLES_KEY, JSON.stringify(normalizeTables(list || []))); }
let TABLES = loadTables();
function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const stored = raw ? JSON.parse(raw) : [];
    const base = Array.isArray(stored) ? stored : [];
    return mergeQrOrders(base.map(o => ({ ...o, createdAt: o.createdAt || new Date().toISOString() })));
  } catch (e) { reportAppError('Chargement des commandes impossible, fallback sur les commandes QR disponibles.', e); }
  return mergeQrOrders([]);
}
function saveOrders(list) { localStorage.setItem(ORDERS_KEY, JSON.stringify((list || []).slice(0, ORDER_HISTORY_LIMIT))); }
function loadStock() {
  try { const raw = localStorage.getItem(STOCK_KEY); if (raw !== null) { const list = JSON.parse(raw); if (Array.isArray(list)) return list; } return STOCK.map(s => ({ ...s })); }
  catch (e) { reportAppError('Chargement du stock impossible, utilisation du stock par défaut.', e); return STOCK.map(s => ({ ...s })); }
}
function saveStock(list) { localStorage.setItem(STOCK_KEY, JSON.stringify(list || [])); }
function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    return {
      sync: typeof saved.sync === 'boolean' ? saved.sync : true,
      pullToRefresh: typeof saved.pullToRefresh === 'boolean' ? saved.pullToRefresh : true,
      notifyOrders: typeof saved.notifyOrders === 'boolean' ? saved.notifyOrders : true,
      autoPrint: typeof saved.autoPrint === 'boolean' ? saved.autoPrint : false,
      compactMode: typeof saved.compactMode === 'boolean' ? saved.compactMode : false
    };
  } catch (e) { return { sync: true, pullToRefresh: true, notifyOrders: true, autoPrint: false, compactMode: false }; }
}

const STOCK = [
  { id: 's1', name: 'Tomates', cat: 'Frais', qty: 12, unit: 'kg', min: 10, status: 'low' },
  { id: 's2', name: 'Poulet', cat: 'Viande', qty: 8, unit: 'kg', min: 5, status: 'ok' },
  { id: 's3', name: 'Saumon', cat: 'Poisson', qty: 3, unit: 'kg', min: 6, status: 'critical' },
  { id: 's4', name: 'Pâtes', cat: 'Épicerie', qty: 25, unit: 'kg', min: 8, status: 'ok' },
  { id: 's5', name: 'Mozzarella', cat: 'Frais', qty: 6, unit: 'kg', min: 5, status: 'low' },
  { id: 's6', name: 'Café grains', cat: 'Épicerie', qty: 15, unit: 'kg', min: 4, status: 'ok' },
  { id: 's7', name: 'Citron', cat: 'Frais', qty: 30, unit: 'pcs', min: 15, status: 'ok' },
  { id: 's8', name: 'Crème fraîche', cat: 'Frais', qty: 4, unit: 'L', min: 6, status: 'critical' },
];

function uniqueCategoryNames(values) {
  const seen = new Set();
  return (values || []).map(value => String(value || '').trim()).filter(value => {
    const key = value.toLocaleLowerCase('fr');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function loadStockCategories() {
  let saved = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(STOCK_CATEGORIES_KEY) || '[]');
    if (Array.isArray(parsed)) saved = parsed;
  } catch (e) { reportAppError('Chargement des catégories de stock impossible, recalcul depuis les articles.', e); }
  return uniqueCategoryNames([...saved, ...STOCK.map(item => item.cat), ...loadStock().map(item => item.cat)]);
}

function saveStockCategories(categories) {
  localStorage.setItem(STOCK_CATEGORIES_KEY, JSON.stringify(uniqueCategoryNames(categories)));
}

const CURRENCIES = [
  { code: 'EUR', label: 'Euro', symbol: '€', locale: 'fr-FR', flag: '🇪🇺' },
  { code: 'USD', label: 'Dollar américain', symbol: '$', locale: 'en-US', flag: '🇺🇸' },
  { code: 'CDF', label: 'Franc congolais', symbol: 'FC', locale: 'fr-CD', flag: '🇨🇩' },
];

const DEFAULT_SETTINGS = {
  restaurantName: 'Le Bistrot',
  phone: '01 42 00 00 00',
  address: '',
  currency: 'USD',
  vatRate: 10,
  notificationSound: 'classique',
  socials: {
    instagram: '',
    facebook: '',
    tiktok: '',
    whatsapp: ''
  },
  loyalty: {
    amount: 10,
    points: 1
  }
};

const NOTIFICATIONS = [];

function reportAppError(context, error) {
  try { console.warn('[RestoPilot] ' + context, error || ''); } catch (_) {}
}

function formatEur(n) {
  return formatMoney(n, getCurrencyCode());
}

const QR_ORDERS_KEY = tenantKey('qr_orders_v1');
const CUSTOMER_KEY = tenantKey('customer_v1');
const DELETED_ORDERS_KEY = tenantKey('deleted_orders_v1');
const SETTINGS_KEY = tenantKey('settings_v1');
const CUSTOMERS_KEY = tenantKey('customers_v1');
const CASH_KEY = tenantKey('cash_v1');
const CASH_SESSIONS_KEY = tenantKey('cash_sessions_v1');
const ORDER_SEQUENCE_KEY = tenantKey('order_sequences_v1');

function loadCustomers() {
  try { const raw = localStorage.getItem(CUSTOMERS_KEY); const list = raw ? JSON.parse(raw) : []; return Array.isArray(list) ? list : []; } catch (e) { reportAppError('Chargement des clients impossible.', e); return []; }
}
function saveCustomers(list) { localStorage.setItem(CUSTOMERS_KEY, JSON.stringify((list || []).slice(0, 500))); }

function normalizePhone(v) {
  let s = String(v || '').trim();
  if (!s) return '';
  // keep leading +, strip everything else non-digit
  const hasPlus = s.startsWith('+');
  s = s.replace(/[^\d]/g, '');
  if (!s) return '';
  // international prefixes
  if (s.startsWith('00')) s = s.slice(2);
  // DR Congo smart normalization
  // +243 / 243 country code
  if (s.startsWith('243') && s.length >= 12) {
    let rest = s.slice(3);
    // sometimes written as 2430XXXXXXXXX
    if (rest.length === 10 && rest.startsWith('0')) rest = rest.slice(1);
    return '+243' + rest;
  }
  // local formats: 0XXXXXXXXX (10 digits) or 9XXXXXXXX (9 digits)
  if (s.length === 10 && s.startsWith('0')) {
    return '+243' + s.slice(1);
  }
  if (s.length === 9 && /^[89]/.test(s)) {
    return '+243' + s;
  }
  // if user typed + and non-DRC, preserve as international
  if (hasPlus) return '+' + s;
  // generic fallback: return digits (or +digits if original had plus)
  return s;
}

function phoneMatchKey(v) {
  const n = normalizePhone(v);
  if (!n) return '';
  const digits = n.replace(/[^\d]/g, '');
  // DRC local, country-code and 00-prefixed forms share one canonical key.
  if (n.startsWith('+243') && digits.length >= 12) return 'drc:' + digits.slice(3);
  // Keep other international numbers whole to avoid accidental matches.
  return (n.startsWith('+') ? 'intl:' : 'local:') + digits;
}

function phonesMatch(a, b) {
  const ka = phoneMatchKey(a);
  const kb = phoneMatchKey(b);
  return !!ka && ka === kb;
}

function findCustomerByPhone(phone) {
  const key = phoneMatchKey(phone);
  if (!key) return null;
  return loadCustomers().find(c => phoneMatchKey(c.phone) === key) || null;
}

function ensureCustomerRecord({ phone, name }) {
  const p = normalizePhone(phone);
  const n = String(name || '').trim();
  if (!p) return null;
  const list = loadCustomers();
  const idx = list.findIndex(c => phonesMatch(c.phone, p));
  const now = new Date().toISOString();
  if (idx >= 0) {
    const next = { ...list[idx], phone: p || list[idx].phone };
    // keep existing name unless missing; always normalize stored phone
    if (!list[idx].name && n) next.name = n;
    next.phone = normalizePhone(list[idx].phone) || p;
    // if stored was un-normalized, update it
    if (next.phone !== list[idx].phone || (!list[idx].name && n)) {
      next.updatedAt = now;
      list[idx] = { ...list[idx], ...next };
      saveCustomers(list);
      return list[idx];
    }
    return list[idx];
  }
  const customer = { phone: p, name: n, points: 0, visits: 0, createdAt: now, updatedAt: now };
  list.unshift(customer);
  saveCustomers(list);
  return customer;
}

function syncCustomersFromStorage() {
  try {
    const local = loadCustomer();
    if (local && local.phone) ensureCustomerRecord(local);
    const orders = loadOrders();
    orders.forEach(o => {
      if (o && o.customer && o.customer.phone) ensureCustomerRecord({ phone: o.customer.phone, name: o.customer.name });
    });
  } catch (e) { /* ignore */ }
}

function upsertCustomer({ phone, name, addPoints = 0, incrementVisit = true }) {
  const p = normalizePhone(phone);
  const n = String(name || '').trim();
  if (!p) return null;
  const list = loadCustomers();
  const idx = list.findIndex(c => phonesMatch(c.phone, p));
  const now = new Date().toISOString();
  const earned = Math.max(0, Math.floor(Number(addPoints) || 0));
  if (idx >= 0) {
    list[idx] = {
      ...list[idx],
      phone: normalizePhone(list[idx].phone) || p,
      name: n || list[idx].name,
      points: Math.max(0, Number(list[idx].points) || 0) + earned,
      updatedAt: now,
      visits: (Number(list[idx].visits) || 0) + (incrementVisit ? 1 : 0)
    };
    saveCustomers(list);
    return list[idx];
  }
  const customer = { phone: p, name: n, points: earned, visits: incrementVisit ? 1 : 0, createdAt: now, updatedAt: now };
  list.unshift(customer);
  saveCustomers(list);
  return customer;
}

function adjustCustomerPoints(phone, name, delta) {
  const p = normalizePhone(phone);
  const change = Math.trunc(Number(delta) || 0);
  if (!p || !change) return findCustomerByPhone(p);
  const list = loadCustomers();
  const idx = list.findIndex(c => phonesMatch(c.phone, p));
  const now = new Date().toISOString();
  if (idx >= 0) {
    list[idx] = {
      ...list[idx],
      phone: normalizePhone(list[idx].phone) || p,
      name: String(name || '').trim() || list[idx].name,
      points: Math.max(0, (Number(list[idx].points) || 0) + change),
      updatedAt: now
    };
    saveCustomers(list);
    return list[idx];
  }
  if (change < 0) return null;
  const customer = { phone: p, name: String(name || '').trim(), points: change, visits: 0, createdAt: now, updatedAt: now };
  list.unshift(customer);
  saveCustomers(list);
  return customer;
}

function loadCashEntries() {
  try {
    const raw = localStorage.getItem(CASH_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (e) { reportAppError('Chargement de la caisse impossible.', e); return []; }
}
function saveCashEntries(list) { localStorage.setItem(CASH_KEY, JSON.stringify((list || []).slice(0, 300))); }
function loadCashSessions() {
  try {
    const sessions = JSON.parse(localStorage.getItem(CASH_SESSIONS_KEY) || '[]');
    return Array.isArray(sessions) ? sessions : [];
  } catch (e) { reportAppError('Chargement des sessions de caisse impossible.', e); return []; }
}
function saveCashSessions(sessions) {
  localStorage.setItem(CASH_SESSIONS_KEY, JSON.stringify((sessions || []).slice(0, 100)));
}
function getOpenCashSession() {
  return loadCashSessions().find(session => session.status === 'open') || null;
}
function addCashEntry(entry) {
  const list = loadCashEntries();
  list.unshift({ ...entry, sessionId: entry.sessionId || getOpenCashSession()?.id || null });
  saveCashEntries(list);
  return list;
}
function exportCashEntriesCsv(entries) {
  const escape = value => '"' + String(value ?? '').replace(/"/g, '""') + '"';
  const rows = [['Date', 'Heure', 'Type', 'Libellé', 'Mode', 'Montant USD', 'Session', 'Référence']];
  (entries || []).forEach(entry => {
    const date = new Date(entry.date || entry.at || Date.now());
    rows.push([
      date.toLocaleDateString('fr-FR'), entry.time || date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      entry.type === 'in' ? 'Entrée' : 'Sortie', entry.label || entry.note || 'Opération de caisse', entry.method || 'Espèces',
      Number(entry.amount) || 0, entry.sessionId || 'Hors session', entry.orderId || entry.ref || ''
    ]);
  });
  const csv = '\uFEFF' + rows.map(row => row.map(escape).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'journal-caisse-' + new Date().toISOString().slice(0, 10) + '.csv';
  document.body.appendChild(link); link.click(); link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function restaurantOrderCode() {
  const words = String(loadSettings().restaurantName || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toUpperCase().match(/[A-Z0-9]+/g) || [];
  const code = words.length > 1 ? words.slice(0, 3).map(word => word[0]).join('') : (words[0] || 'RST').slice(0, 3);
  return (code || 'RST').slice(0, 3);
}

function orderNumberPrefix(date, code = restaurantOrderCode()) {
  return `${code}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
}

function orderDate(order) {
  const value = order?.createdAt || order?.paidAt || order?.date || order?.updatedAt;
  const parsed = value ? new Date(value) : new Date();
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function createOrderNumber(date = new Date()) {
  const prefix = orderNumberPrefix(date);
  const used = new Set([...loadOrders(), ...loadQrOrders()].map(order => order.id));
  let sequences = {};
  try { sequences = JSON.parse(localStorage.getItem(ORDER_SEQUENCE_KEY) || '{}') || {}; } catch (e) { reportAppError('Lecture de la séquence des commandes impossible, recalcul automatique.', e); sequences = {}; }
  const existingMax = [...used].reduce((max, id) => {
    const match = String(id).match(new RegExp('^' + prefix + '-(\\d+)$'));
    return match ? Math.max(max, Number(match[1]) || 0) : max;
  }, 0);
  let sequence = Math.max(Number(sequences[prefix]) || 0, existingMax) + 1;
  let id = `${prefix}-${String(sequence).padStart(4, '0')}`;
  while (used.has(id)) {
    sequence += 1;
    id = `${prefix}-${String(sequence).padStart(4, '0')}`;
  }
  sequences[prefix] = sequence;
  localStorage.setItem(ORDER_SEQUENCE_KEY, JSON.stringify(sequences));
  return id;
}

function migrateOrderNumbers() {
  const migrationKey = tenantKey('order_numbers_restaurant_month_sequence_v1');
  if (localStorage.getItem(migrationKey)) return;
  try {
    const savedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    const savedQrOrders = JSON.parse(localStorage.getItem(QR_ORDERS_KEY) || '[]');
    const orders = [...(Array.isArray(savedOrders) ? savedOrders : []), ...(Array.isArray(savedQrOrders) ? savedQrOrders : [])];
    const unique = new Map();
    orders.forEach(order => {
      if (order?.id) unique.set(order.id, { ...(unique.get(order.id) || {}), ...order });
    });
    const sorted = [...unique.values()].map(order => ({ order, date: orderDate(order) }))
      .sort((a, b) => a.date - b.date || String(a.order.id).localeCompare(String(b.order.id)));
    const counts = new Map();
    const idMap = new Map();
    sorted.forEach(({ order, date }) => {
      const prefix = orderNumberPrefix(date);
      const sequence = (counts.get(prefix) || 0) + 1;
      counts.set(prefix, sequence);
      idMap.set(order.id, `${prefix}-${String(sequence).padStart(4, '0')}`);
    });
    if (idMap.size) {
      const updateIds = list => (Array.isArray(list) ? list : []).map(order => ({ ...order, id: idMap.get(order.id) || order.id }));
      saveOrders(updateIds(savedOrders));
      saveQrOrders(updateIds(savedQrOrders));
      const cashEntries = loadCashEntries().map(entry => {
        const nextId = idMap.get(entry.orderId);
        if (!nextId) return entry;
        const label = String(entry.label || '');
        return { ...entry, orderId: nextId, label: label.replace(entry.orderId, nextId) };
      });
      saveCashEntries(cashEntries);
      const deleted = loadDeletedOrderIds();
      localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify([...new Set([...deleted].map(id => idMap.get(id) || id))].slice(-200)));
      const activeOrderKeys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index))
        .filter(key => key && key.startsWith(tenantKey('active_qr_order_')));
      activeOrderKeys.forEach(key => {
        const oldId = localStorage.getItem(key);
        if (idMap.has(oldId)) localStorage.setItem(key, idMap.get(oldId));
      });
    }
    const nextSequences = {};
    counts.forEach((count, prefix) => { nextSequences[prefix] = count; });
    localStorage.setItem(ORDER_SEQUENCE_KEY, JSON.stringify(nextSequences));
    localStorage.setItem(migrationKey, '1');
  } catch (e) {
    console.error('La renumérotation des commandes a échoué.', e);
  }
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, socials: { ...DEFAULT_SETTINGS.socials }, loyalty: { ...DEFAULT_SETTINGS.loyalty } };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...DEFAULT_SETTINGS, socials: { ...DEFAULT_SETTINGS.socials }, loyalty: { ...DEFAULT_SETTINGS.loyalty } };
    }
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      currency: 'USD',
      address: parsed.address === '12 rue des Fleurs, 75002 Paris' ? '' : String(parsed.address || ''),
      socials: { ...DEFAULT_SETTINGS.socials, ...((parsed && parsed.socials) || {}) },
      loyalty: { ...DEFAULT_SETTINGS.loyalty, ...((parsed && parsed.loyalty) || {}) }
    };
  } catch (e) {
    reportAppError('Chargement des réglages impossible, utilisation des valeurs par défaut.', e);
    return { ...DEFAULT_SETTINGS, socials: { ...DEFAULT_SETTINGS.socials }, loyalty: { ...DEFAULT_SETTINGS.loyalty } };
  }
}

function getCurrencyCode() {
  return 'USD';
}

function getVatRate() {
  const rate = Number(loadSettings().vatRate);
  return Number.isFinite(rate) ? Math.min(100, Math.max(0, rate)) : 10;
}

function getCurrencyMeta(code = getCurrencyCode()) {
  const list = (typeof CURRENCIES !== 'undefined' && Array.isArray(CURRENCIES)) ? CURRENCIES : [
    { code: 'EUR', label: 'Euro', symbol: '€', locale: 'fr-FR', flag: '🇪🇺' },
    { code: 'USD', label: 'Dollar américain', symbol: '$', locale: 'en-US', flag: '🇺🇸' },
    { code: 'CDF', label: 'Franc congolais', symbol: 'FC', locale: 'fr-CD', flag: '🇨🇩' },
  ];
  return list.find(c => c.code === code) || list[0];
}

function formatMoney(n, code = getCurrencyCode()) {
  const amount = Number(n) || 0;
  const meta = getCurrencyMeta(code);
  if (meta.code === 'CDF') {
    const num = Math.round(amount).toLocaleString('fr-FR');
    return num + ' FC';
  }
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: 'currency',
      currency: meta.code,
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2
    }).format(amount);
  } catch (e) {
    const value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
    return value + ' ' + meta.symbol;
  }
}

function receiptAscii(value) {
  return String(value ?? '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/gi, 'oe').replace(/æ/gi, 'ae')
    .replace(/[’‘]/g, "'").replace(/[–—]/g, '-')
    .replace(/[^\x20-\x7E]/g, '');
}

function downloadReceiptPdf(order, openForPrinting = false) {
  const settings = loadSettings();
  const currency = getCurrencyCode();
  const amount = value => Math.max(0, Number(value) || 0);
  const money = value => {
    const number = amount(value);
    if (currency === 'USD') return '$' + number.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (currency === 'CDF') return Math.round(number).toLocaleString('en-US') + ' FC';
    return number.toFixed(2).replace('.', ',') + ' EUR';
  };
  const items = Array.isArray(order.lines) && order.lines.length
    ? order.lines.map(line => ({ name: line.name || 'Article', qty: Math.max(1, Number(line.qty) || 1), price: amount(line.price) }))
    : [{ name: 'Articles', qty: Math.max(1, Number(order.items) || 1), price: amount(order.total) / Math.max(1, Number(order.items) || 1) }];
  const total = order.total !== undefined && order.total !== null && Number.isFinite(Number(order.total))
    ? amount(order.total)
    : items.reduce((sum, line) => sum + line.qty * line.price, 0);
  const bonusUsed = amount(order.bonusUsed);
  const grossTotal = order.subtotalBeforeBonus !== undefined ? amount(order.subtotalBeforeBonus) : total + bonusUsed;
  const storedVatRate = Number(order.vatRate);
  const vatRate = Number.isFinite(storedVatRate) ? Math.min(100, Math.max(0, storedVatRate)) : getVatRate();
  const subtotal = grossTotal / (1 + vatRate / 100);
  const vat = grossTotal - subtotal;
  const bonusPoints = pointsForOrder(order);
  const date = new Date(order.paidAt || order.createdAt || Date.now());
  const rows = [];
  const center = (text, size = 8, bold = false) => rows.push({ text: receiptAscii(text), align: 'center', size, bold });
  const left = (text, size = 8, bold = false) => rows.push({ text: receiptAscii(text), align: 'left', size, bold });
  const pair = (a, b, size = 8, bold = false) => rows.push({ left: receiptAscii(a), right: receiptAscii(b), size, bold });
  const separator = () => rows.push({ text: '--------------------------------------', align: 'center', size: 8, gap: 2 });
  const wrap = (text, width = 34) => {
    const words = receiptAscii(text).split(/\s+/).filter(Boolean);
    const output = [];
    let line = '';
    words.forEach(word => {
      if (word.length > width) {
        if (line) { output.push(line); line = ''; }
        for (let i = 0; i < word.length; i += width) output.push(word.slice(i, i + width));
      } else if (!line) line = word;
      else if ((line + ' ' + word).length <= width) line += ' ' + word;
      else { output.push(line); line = word; }
    });
    if (line) output.push(line);
    return output.length ? output : [''];
  };

  wrap(settings.restaurantName || 'Restaurant', 30).forEach(text => center(text, 11, true));
  center('Adresse: ' + (settings.address && settings.address.trim() ? settings.address.trim() : 'a renseigner dans les reglages'), 8);
  if (settings.phone && settings.phone !== '01 42 00 00 00') center('Tel: ' + settings.phone, 8);
  separator();
  center('TICKET DE CAISSE', 9, true);
  left('Commande: ' + (order.id || '—'));
  left('Date: ' + date.toLocaleDateString('fr-FR') + '  ' + (order.time || date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })));
  if (order.table) left('Service: ' + order.table + (order.channel ? ' / ' + order.channel : ''));
  if (order.customer?.name) left('Client: ' + order.customer.name);
  if (order.customer?.phone) left('Tel client: ' + order.customer.phone);
  separator();
  pair('ARTICLES', 'TOTAL', 8, true);
  items.forEach(item => {
    wrap(item.name, 34).forEach(text => left(text, 8));
    pair(item.qty + ' x ' + money(item.price), money(item.qty * item.price));
  });
  separator();
  pair('Sous-total HT', money(subtotal));
  pair('TVA (' + vatRate + '%)', money(vat));
  if (bonusUsed > 0) {
    pair('TOTAL TTC', money(grossTotal));
    pair('Bonus utilisé :', '-' + money(bonusUsed) + ' (' + pointsRedeemedForOrder(order) + ' pts)', 8, true);
    pair('NET À PAYER', money(total), 10, true);
  } else {
    pair('TOTAL TTC', money(total), 10, true);
  }
  if (bonusPoints > 0) {
    separator();
    pair('Points fidelite acquis', bonusPoints + ' point' + (bonusPoints > 1 ? 's' : ''), 8, true);
  }
  separator();
  left('Paiement: ' + (order.paymentMethod || 'A preciser'));
  left('Statut: ' + (order.status === 'paid' ? 'PAYE' : (order.status === 'cancelled' ? 'ANNULE' : 'NON ENCAISSE')));
  separator();
  center('MERCI DE VOTRE VISITE', 8, true);
  center(settings.restaurantName || 'Restaurant', 7);

  const pageWidth = 226.77;
  const lineHeights = rows.map(row => (row.size >= 10 ? 16 : 12) + (row.gap || 0));
  const pageHeight = Math.max(220, 28 + lineHeights.reduce((sum, value) => sum + value, 0));
  let y = pageHeight - 18;
  const commands = [];
  const draw = (text, align, size, bold) => {
    const safe = receiptAscii(text).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    const width = safe.length * size * 0.6;
    const x = align === 'center' ? (pageWidth - width) / 2 : (align === 'right' ? pageWidth - 14 - width : 14);
    commands.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${safe}) Tj ET`);
  };
  rows.forEach(row => {
    if (row.left !== undefined) {
      draw(row.left, 'left', row.size, row.bold);
      draw(row.right, 'right', row.size, row.bold);
    } else draw(row.text, row.align, row.size, row.bold);
    y -= (row.size >= 10 ? 16 : 12) + (row.gap || 0);
  });
  const stream = commands.join('\n') + '\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach(offset => { pdf += String(offset).padStart(10, '0') + ' 00000 n \n'; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  if (openForPrinting) {
    const printTab = window.open(url, '_blank');
    if (printTab) {
      window.setTimeout(() => {
        try { printTab.focus(); printTab.print(); }
        catch (error) { reportAppError('Ouverture de la fenêtre d’impression impossible.', error); }
      }, 700);
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      return;
    }
  }
  const link = document.createElement('a');
  const safeId = receiptAscii(order.id || 'commande').replace(/[^A-Za-z0-9-]+/g, '-');
  link.href = url;
  link.download = `facture-${safeId || 'commande'}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openPrinterSelectionDialog() {
  const settings = loadSettings();
  const escape = value => String(value || '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.title = 'Configuration de l’imprimante';
  frame.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;';
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  if (!doc) { frame.remove(); return; }
  doc.open();
  doc.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Configuration imprimante RestoPilot</title><style>@page{size:A4;margin:20mm}body{font:16px/1.5 Arial,sans-serif;color:#202a26;text-align:center;padding-top:30mm}h1{font-size:24px}p{margin:8px}</style></head><body><h1>${escape(settings.restaurantName || 'RestoPilot')}</h1><p>Test de configuration de l’imprimante</p>${settings.address ? `<p>${escape(settings.address)}</p>` : ''}${settings.phone ? `<p>${escape(settings.phone)}</p>` : ''}</body></html>`);
  doc.close();
  const cleanup = () => window.setTimeout(() => frame.remove(), 500);
  frame.contentWindow.addEventListener('afterprint', cleanup, { once: true });
  window.setTimeout(() => {
    try { frame.contentWindow.focus(); frame.contentWindow.print(); }
    catch (error) { frame.remove(); reportAppError('Ouverture du choix d’imprimante impossible.', error); }
  }, 100);
}

function printReceiptAutomatically(order, documentTitle = 'TICKET DE CAISSE') {
  if (!order || typeof window === 'undefined' || typeof document === 'undefined') return;
  const settings = loadSettings();
  const currency = getCurrencyCode();
  const money = value => formatMoney(Number(value) || 0, currency);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const lines = Array.isArray(order.lines) ? order.lines : [];
  const total = Math.max(0, Number(order.total) || 0);
  const bonusUsed = Math.max(0, Number(order.bonusUsed) || 0);
  const grossTotal = order.subtotalBeforeBonus !== undefined ? Math.max(0, Number(order.subtotalBeforeBonus) || 0) : total + bonusUsed;
  const rawVatRate = Number(order.vatRate);
  const vatRate = Number.isFinite(rawVatRate) ? Math.min(100, Math.max(0, rawVatRate)) : getVatRate();
  const subtotal = grossTotal / (1 + vatRate / 100);
  const vat = grossTotal - subtotal;
  const date = new Date(order.paidAt || order.createdAt || Date.now());
  const rows = lines.map(line => {
    const qty = Math.max(1, Number(line.qty) || 1);
    return `<tr><td>${qty} × ${escapeHtml(line.name || 'Article')}</td><td>${money((Number(line.price) || 0) * qty)}</td></tr>`;
  }).join('');
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title = 'Ticket de caisse à imprimer';
  iframe.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;';
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument;
  if (!doc) { iframe.remove(); return; }
  doc.open();
  const totals = `<div class="pair"><span>Sous-total HT</span><span>${money(subtotal)}</span></div><div class="pair"><span>TVA (${vatRate} %)</span><span>${money(vat)}</span></div>${bonusUsed > 0 ? `<div class="pair"><span>TOTAL TTC</span><span>${money(grossTotal)}</span></div><div class="pair"><span>Bonus utilisé :</span><span>−${money(bonusUsed)} (${pointsRedeemedForOrder(order)} pts)</span></div>` : ''}<div class="pair grand"><span>${bonusUsed > 0 ? 'NET À PAYER' : 'TOTAL TTC'}</span><span>${money(total)}</span></div>`;
  doc.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${escapeHtml(documentTitle)} ${escapeHtml(order.id || '')}</title><style>@page{size:80mm auto;margin:4mm}*{box-sizing:border-box}body{width:72mm;margin:0 auto;color:#111;font:12px/1.4 Arial,sans-serif}header{text-align:center;padding-bottom:10px;border-bottom:1px dashed #777}h1{font-size:18px;margin:0 0 4px}p{margin:3px 0}h2{text-align:center;font-size:14px;margin:12px 0 8px}table{width:100%;border-collapse:collapse;margin:10px 0}td{padding:4px 0;vertical-align:top}td:last-child{text-align:right;white-space:nowrap;padding-left:6px}.rule{border-top:1px dashed #777;margin:8px 0}.pair{display:flex;justify-content:space-between;gap:8px;margin:4px 0}.grand{font-size:16px;font-weight:700;margin-top:8px}footer{text-align:center;border-top:1px dashed #777;margin-top:10px;padding-top:9px}</style></head><body><header><h1>${escapeHtml(settings.restaurantName || 'Restaurant')}</h1>${settings.address ? `<p>${escapeHtml(settings.address)}</p>` : ''}${settings.phone ? `<p>${escapeHtml(settings.phone)}</p>` : ''}</header><h2>${escapeHtml(documentTitle)}</h2><p>Commande : ${escapeHtml(order.id || '—')}</p><p>${escapeHtml(date.toLocaleDateString('fr-FR'))} · ${escapeHtml(order.time || date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }))}</p>${order.table ? `<p>Service : ${escapeHtml(order.table)}</p>` : ''}<div class="rule"></div><table>${rows}</table><div class="rule"></div>${totals}<div class="rule"></div><p>Paiement : ${escapeHtml(order.paymentMethod || 'Espèces')}</p>${documentTitle === 'FACTURE' ? `<p>Statut : ${escapeHtml(order.status === 'paid' ? 'Payée' : 'Non encaissée')}</p>` : ''}<footer>Merci de votre visite</footer></body></html>`);
  doc.close();
  const cleanup = () => window.setTimeout(() => iframe.remove(), 500);
  iframe.contentWindow.addEventListener('afterprint', cleanup, { once: true });
  window.setTimeout(() => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } catch (error) {
      iframe.remove();
      reportAppError('Impression automatique du ticket impossible.', error);
    }
  }, 120);
}

function getLoyaltyRules() {
  const s = loadSettings();
  const amount = Number(s.loyalty?.amount) || 10;
  const points = Number(s.loyalty?.points) || 1;
  return { amount: amount > 0 ? amount : 10, points: points > 0 ? points : 1, currency: s.loyalty?.currency || s.currency || 'USD' };
}

function pointsForAmount(total) {
  const rules = getLoyaltyRules();
  const spend = Number(total) || 0;
  return Math.floor((spend + Number.EPSILON * Math.max(1, Math.abs(spend))) / rules.amount) * rules.points;
}

function migrateLoyaltyRule() {
  const migrationKey = tenantKey('loyalty_usd_10_for_1_v1');
  if (localStorage.getItem(migrationKey)) return;
  const settings = loadSettings();
  settings.loyalty = { ...settings.loyalty, amount: 10, points: 1, currency: settings.currency || 'USD' };
  saveSettings(settings);
  localStorage.setItem(migrationKey, '1');
}

function pointsForOrder(order) {
  if (!order || order.status === 'cancelled' || !order.customer?.phone) return 0;
  if (order.pointsEarned !== undefined && order.pointsEarned !== null && Number.isFinite(Number(order.pointsEarned))) {
    return Math.max(0, Math.floor(Number(order.pointsEarned)));
  }
  if (order.saleType === 'table') return 0;
  return pointsForAmount(order.total);
}

function moneyFromPoints(points) {
  return Math.max(0, Number(points) || 0);
}

function pointsRedeemedForOrder(order) {
  if (!order || order.pointsRedemptionRefunded) return 0;
  return Math.max(0, Math.floor(Number(order.pointsRedeemed) || 0));
}

function customerPointsBalance(phone, excludingOrderId = '') {
  if (!phone) return 0;
  const customer = findCustomerByPhone(phone);
  const relatedOrders = loadOrders().filter(order => phonesMatch(order?.customer?.phone, phone));
  const redeemed = relatedOrders.reduce((sum, order) => sum + pointsRedeemedForOrder(order), 0);
  const earned = relatedOrders.reduce((sum, order) => sum + pointsForOrder(order), 0);
  const savedBalance = Math.max(0, Number(customer?.points) || 0);
  const balance = Math.max(0, Math.max(savedBalance + redeemed, earned) - redeemed);
  const excludedOrder = excludingOrderId && relatedOrders.find(order => order.id === excludingOrderId && order.status !== 'paid');
  return Math.max(0, balance - (excludedOrder ? pointsForOrder(excludedOrder) : 0));
}

function getCustomerStats() {
  const customers = loadCustomers();
  const orders = loadOrders();
  const byPhone = new Map();
  customers.forEach(c => {
    const phone = normalizePhone(c.phone);
    const key = phoneMatchKey(phone);
    if (!key) return;
    byPhone.set(key, { ...c, phone, points: Number(c.points) || 0, visits: Number(c.visits) || 0 });
  });
  // include customers seen in orders but missing from customers list
  orders.forEach(o => {
    const phone = normalizePhone(o?.customer?.phone);
    const key = phoneMatchKey(phone);
    if (!key) return;
    if (!byPhone.has(key)) {
      byPhone.set(key, { phone, name: o?.customer?.name || '', points: 0, visits: 0, createdAt: o?.createdAt || null, updatedAt: o?.updatedAt || null });
    } else if (!byPhone.get(key).name && o?.customer?.name) {
      byPhone.set(key, { ...byPhone.get(key), name: o.customer.name });
    }
  });

  let changed = false;
  const merged = Array.from(byPhone.values()).map(c => {
    const custOrders = orders.filter(o => phonesMatch(o?.customer?.phone, c.phone) && o.status !== 'cancelled');
    const spent = custOrders.reduce((s,o) => s + (Number(o.total) || 0), 0);
    const earnedFromOrders = custOrders.reduce((s,o) => s + pointsForOrder(o), 0);
    const redeemedFromOrders = orders.filter(o => phonesMatch(o?.customer?.phone, c.phone)).reduce((s,o) => s + pointsRedeemedForOrder(o), 0);
    const reconciledPoints = Math.max(0, Math.max((Number(c.points) || 0) + redeemedFromOrders, earnedFromOrders) - redeemedFromOrders);
    const normalizedPhone = normalizePhone(c.phone) || c.phone;
    if (reconciledPoints !== (Number(c.points) || 0) || normalizedPhone !== c.phone) {
      c = { ...c, phone: normalizedPhone, points: reconciledPoints, updatedAt: new Date().toISOString() };
      changed = true;
    }
    const last = custOrders[0] ? (custOrders[0].updatedAt || custOrders[0].createdAt || null) : (c.updatedAt || c.createdAt || null);
    return { ...c, phone: normalizedPhone, spent, orderCount: custOrders.length, lastOrderAt: last };
  }).sort((a,b) => b.spent - a.spent || (b.orderCount - a.orderCount));

  if (changed) {
    // persist reconciled points back to customers storage (dedupe by phone key)
    const existing = loadCustomers();
    const map = new Map();
    existing.forEach(c => {
      const p = normalizePhone(c.phone);
      const k = phoneMatchKey(p);
      if (!k) return;
      const prev = map.get(k) || {};
      map.set(k, { ...prev, ...c, phone: p || prev.phone || c.phone, name: c.name || prev.name || '', points: Math.max(Number(prev.points)||0, Number(c.points)||0) });
    });
    merged.forEach(c => {
      const k = phoneMatchKey(c.phone);
      if (!k) return;
      const prev = map.get(k) || {};
      map.set(k, { ...prev, ...c, phone: c.phone, name: c.name || prev.name || '', points: Number(c.points) || 0 });
    });
    saveCustomers(Array.from(map.values()));
  }

  return merged;
}

const NOTIFICATION_SOUNDS = [
  { id: 'classique', label: 'Classique', file: 'assets/sounds/classique.wav' },
  { id: 'cloche-claire', label: 'Cloche claire', file: 'assets/sounds/cloche-claire.wav' },
  { id: 'alerte-digitale', label: 'Alerte digitale', file: 'assets/sounds/alerte-digitale.wav' },
  { id: 'sonnette-cuisine', label: 'Sonnette cuisine', file: 'assets/sounds/sonnette-cuisine.wav' },
  { id: 'annonce-forte', label: 'Annonce forte', file: 'assets/sounds/annonce-forte.wav' },
  { id: 'marimba', label: 'Marimba', file: 'assets/sounds/marimba.wav' },
  { id: 'pop-positif', label: 'Pop positif', file: 'assets/sounds/pop-positif.wav' },
  { id: 'sirene-courte', label: 'Sirène courte', file: 'assets/sounds/sirene-courte.wav' },
  { id: 'gong', label: 'Gong', file: 'assets/sounds/gong.wav' },
  { id: 'carillon-porte', label: 'Carillon porte', file: 'assets/sounds/carillon-porte.wav' },
  { id: 'alarme-urgente', label: 'Alarme urgente', file: 'assets/sounds/alarme-urgente.wav' },
];

function getSelectedNotificationSoundId() {
  try {
    const s = loadSettings();
    const id = s && s.notificationSound;
    if (NOTIFICATION_SOUNDS.some(x => x.id === id)) return id;
  } catch (e) {}
  return 'classique';
}

function getNotificationSoundFile(id) {
  const found = NOTIFICATION_SOUNDS.find(s => s.id === (id || getSelectedNotificationSoundId()));
  return (found || NOTIFICATION_SOUNDS[0]).file;
}

let orderAudioContext = null;
let notificationAudioUnlocked = false;
let sharedNotificationAudio = null;

function getOrderAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!orderAudioContext || orderAudioContext.state === 'closed') orderAudioContext = new AudioCtx();
  return orderAudioContext;
}

function unlockOrderSound() {
  try {
    const ctx = getOrderAudioContext();
    if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
    if (!notificationAudioUnlocked) {
      const file = getNotificationSoundFile();
      if (!sharedNotificationAudio || !sharedNotificationAudio.src.endsWith(file)) {
        sharedNotificationAudio = new Audio(file);
        sharedNotificationAudio.preload = 'auto';
      }
      const audio = sharedNotificationAudio;
      audio.muted = true;
      const p = audio.play();
      if (p && p.then) p.then(() => {
        try { audio.pause(); audio.currentTime = 0; } catch (e) {}
        notificationAudioUnlocked = true;
      }).catch(() => {});
      else notificationAudioUnlocked = true;
    }
  } catch (e) { /* audio is optional */ }
}

function previewNotificationSound(soundId) {
  try {
    const file = getNotificationSoundFile(soundId);
    const a = new Audio(file);
    a.volume = 1;
    a.preload = 'auto';
    a.play().catch(() => {
      // fallback: try web audio beep-ish using existing chime
      try { playOrderSoundFallback(); } catch (e) {}
    });
  } catch (e) { /* preview optional */ }
}

function scheduleOrderChime(ctx) {
  try {
    const playTone = (freq, start, dur, type = 'triangle', vol = 0.7) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
      gain.gain.setValueAtTime(vol * 0.82, start + dur * 0.62);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };
    const now = ctx.currentTime;
    // Loud fallback chime.
    playTone(659.25, now, 0.28, 'triangle', 0.72);
    playTone(783.99, now + 0.20, 0.32, 'triangle', 0.74);
    playTone(1046.5, now + 0.42, 0.62, 'sine', 0.88);
    playTone(1318.5, now + 0.46, 0.58, 'triangle', 0.45);
  } catch (e) { /* autoplay restrictions may block sound */ }
}

function playOrderSoundFallback() {
  try {
    const ctx = getOrderAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => scheduleOrderChime(ctx)).catch(() => {});
      return;
    }
    scheduleOrderChime(ctx);
  } catch (e) { /* autoplay restrictions may block sound */ }
}

function playOrderSound(soundId) {
  try {
    const file = getNotificationSoundFile(soundId);
    if (!sharedNotificationAudio || !sharedNotificationAudio.src.endsWith(file)) {
      sharedNotificationAudio = new Audio(file);
      sharedNotificationAudio.preload = 'auto';
    }
    const audio = sharedNotificationAudio;
    audio.muted = false;
    audio.volume = 1;
    audio.currentTime = 0;
    const p = audio.play();
    if (p && p.catch) p.catch(() => playOrderSoundFallback());
  } catch (e) {
    try { playOrderSoundFallback(); } catch (err) {}
  }
}

function getDesktopNotificationsPermission() {
  try {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    if (window.location.protocol === 'file:' || !window.isSecureContext) return 'insecure';
    return Notification.permission;
  } catch (e) { return 'unsupported'; }
}

async function ensureDesktopNotificationsPermission() {
  try {
    if (window.location.protocol === 'file:' || !window.isSecureContext) return 'insecure';
    if (!('Notification' in window)) return 'unsupported';
    if (Notification.permission === 'granted') return 'granted';
    if (Notification.permission === 'denied') return 'denied';
    const res = await Notification.requestPermission();
    return res;
  } catch (e) {
    return 'unsupported';
  }
}

async function notifyDesktopOrder(title, body) {
  try {
    if (!window.isSecureContext) return;
    if (!('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    const options = { body, silent: false, tag: 'restopilot-order-' + Date.now() };
    if ('serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification) {
          await reg.showNotification(title, options);
          return;
        }
      } catch (e) { console.warn('Notification via service worker échouée, essai direct.', e); }
    }
    const n = new Notification(title, options);
    setTimeout(() => { try { n.close(); } catch (e) { /* fermeture notification non critique */ } }, 5000);
  } catch (e) {
    console.warn('Impossible d’afficher la notification de commande.', e);
  }
}

function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...settings, currency: 'USD', loyalty: { ...(settings.loyalty || {}), currency: 'USD' } }));
}

function normalizeSocialUrl(value, network) {
  const v = String(value || '').trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  if (network === 'whatsapp') {
    const digits = v.replace(/[^\d+]/g, '');
    return digits ? 'https://wa.me/' + digits.replace(/^\+/, '') : '';
  }
  if (network === 'instagram') return 'https://instagram.com/' + v.replace(/^@/, '');
  if (network === 'facebook') return 'https://facebook.com/' + v.replace(/^@/, '');
  if (network === 'tiktok') return 'https://tiktok.com/@' + v.replace(/^@/, '');
  return 'https://' + v;
}

function loadQrOrders() {
  try {
    const raw = localStorage.getItem(QR_ORDERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    reportAppError('Chargement des commandes QR impossible.', e);
    return [];
  }
}

function saveQrOrders(list) {
  localStorage.setItem(QR_ORDERS_KEY, JSON.stringify((list || []).slice(0, QR_ORDER_HISTORY_LIMIT)));
}

function loadDeletedOrderIds() {
  try {
    const raw = localStorage.getItem(DELETED_ORDERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(list) ? list : []);
  } catch (e) {
    reportAppError('Chargement des suppressions de commandes impossible.', e);
    return new Set();
  }
}

function markOrderDeleted(orderId) {
  const set = loadDeletedOrderIds();
  set.add(orderId);
  localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify([...set].slice(-200)));
}

function unmarkOrderDeleted(orderId) {
  const set = loadDeletedOrderIds();
  if (set.has(orderId)) {
    set.delete(orderId);
    localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify([...set].slice(-200)));
  }
}

function saveQrOrder(order) {
  unmarkOrderDeleted(order.id);
  const list = loadQrOrders();
  const idx = list.findIndex(o => o.id === order.id);
  if (idx >= 0) list[idx] = { ...list[idx], ...order };
  else list.unshift(order);
  saveQrOrders(list);
}

function deleteQrOrder(orderId) {
  const list = loadQrOrders().filter(o => o.id !== orderId);
  saveQrOrders(list);
  markOrderDeleted(orderId);
}

function mergeQrOrders(existingOrders) {
  const qrOrders = loadQrOrders();
  const deleted = loadDeletedOrderIds();
  const byId = new Map(existingOrders.filter(o => !deleted.has(o.id)).map(o => [o.id, o]));
  // Remove deleted from existing
  // Upsert QR orders; preserve admin status if admin already moved it forward.
  qrOrders.forEach(qo => {
    if (!qo || !qo.id || deleted.has(qo.id)) return;
    const existing = byId.get(qo.id);
    if (!existing) {
      byId.set(qo.id, qo);
    } else {
      const adminMoved = existing.status && existing.status !== 'new' && qo.status === 'new';
      byId.set(qo.id, { ...existing, ...qo, status: adminMoved ? existing.status : (qo.status || existing.status) });
    }
  });
  const existingIds = new Set(existingOrders.map(o => o.id));
  const incoming = qrOrders.filter(o => o && o.id && !existingIds.has(o.id) && !deleted.has(o.id));
  const merged = existingOrders.filter(o => !deleted.has(o.id)).map(o => byId.get(o.id) || o);
  return [...incoming, ...merged].filter((o, i, arr) => arr.findIndex(x => x.id === o.id) === i).slice(0, ORDER_HISTORY_LIMIT);
}

function loadCustomer() {
  try {
    const raw = localStorage.getItem(CUSTOMER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveCustomer(customer) {
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
}

function customerName(customer) {
  if (!customer || !customer.name) return 'client';
  return String(customer.name).trim().split(/\s+/)[0];
}

function statusInfo(status) {
  const map = {
    new:      { label: 'Nouvelle',    pill: 'pill-info',    icon: AlertCircle },
    prep:     { label: 'En cours',    pill: 'pill-warn',    icon: Clock },
    ready:    { label: 'Prête',       pill: 'pill-success', icon: CheckCircle2 },
    paid:     { label: 'Payée',       pill: 'pill-muted',   icon: Check },
    cancelled:{ label: 'Annulée',     pill: 'pill-danger',  icon: XCircle },
  };
  return map[status] || map.new;
}

const ACTIVE_ORDER_STATUSES = ['new', 'prep', 'ready'];
function isActiveOrder(order) {
  return !!order && ACTIVE_ORDER_STATUSES.includes(order.status);
}
function isQrMenuOrder(order) {
  return !!order && (order.channel === 'QR' || order.source === 'qr-menu');
}

function tableStatusInfo(status) {
  const map = {
    free:     { label: 'Libre',    tone: 'free' },
    occupied: { label: 'Occupée',  tone: 'occupied' },
    ready:    { label: 'À servir', tone: 'ready' },
    paid:     { label: 'Payée',    tone: 'paid' },
  };
  return map[status] || map.free;
}

/* ----------------------------------------------------------
   Small UI primitives
   ---------------------------------------------------------- */
function SectionHeader({ title, subtitle, action }) {
  return html`
    <div className="section-header">
      <div className="section-header-text">
        <h2 className="section-title">${title}</h2>
        ${subtitle ? html`<p className="section-subtitle">${subtitle}</p>` : null}
      </div>
      ${action ? html`<div className="section-header-action">${action}</div>` : null}
    </div>
  `;
}

function EmptyState({ icon, title, text }) {
  return html`
    <div className="empty-state">
      <div className="empty-icon"><${Icon} icon=${icon} size=${28} /></div>
      <p className="empty-title">${title}</p>
      ${text ? html`<p className="empty-text">${text}</p>` : null}
    </div>
  `;
}

/* ----------------------------------------------------------
   Pull To Refresh (mobile/tablette)
   - activates only at top of scroll container
   - touch-only, vertical gesture
   - no conflict with horizontal gestures or inner scrolls
   - real refresh callback (async), no double trigger
   ---------------------------------------------------------- */
function PullToRefresh({ onRefresh, children, className = '', scrollRef: externalRef }) {
  const localRef = useRef(null);
  const scrollRef = externalRef || localRef;
  const startY = useRef(0);
  const startX = useRef(0);
  const pullYRef = useRef(0);
  const pulling = useRef(false);
  const armed = useRef(false);
  const refreshingRef = useRef(false);
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [done, setDone] = useState(false);
  const enabled = loadPreferences().pullToRefresh;

  const threshold = 72;
  const maxPull = 120;

  const getScrollTop = () => {
    const el = scrollRef.current;
    // If the wrapper itself is scrollable, use it; otherwise fall back to window scroll.
    if (el) {
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      const canScroll = (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1;
      if (canScroll) return el.scrollTop;
    }
    return window.scrollY || document.documentElement.scrollTop || 0;
  };

  const atTop = () => getScrollTop() <= 0;

  const setPull = (v) => { pullYRef.current = v; setPullY(v); };

  const finish = async () => {
    const currentPull = pullYRef.current;
    const wasArmed = armed.current;
    pulling.current = false;
    armed.current = false;
    if (!wasArmed || refreshingRef.current) {
      setPull(0);
      return;
    }
    const shouldRefresh = currentPull >= threshold;
    if (!shouldRefresh) {
      setPull(0);
      return;
    }
    refreshingRef.current = true;
    setRefreshing(true);
    setPull(56);
    try {
      await onRefresh();
      setDone(true);
      setTimeout(() => setDone(false), 900);
    } catch (err) {
      // Surface a minimal error; the app also shows toasts for explicit actions.
      console.error('Refresh failed', err);
      setDone(false);
    } finally {
      refreshingRef.current = false;
      setRefreshing(false);
      setPull(0);
    }
  };

  // Attach non-passive touchmove so we can preventDefault when handling the pull.
  useEffect(() => {
    if (!enabled) return;
    const el = scrollRef.current;
    if (!el) return;

    const onTouchStart = (e) => {
      if (refreshingRef.current) return;
      if (!atTop()) return;
      if (e.touches.length !== 1) return;
      startY.current = e.touches[0].clientY;
      startX.current = e.touches[0].clientX;
      pulling.current = true;
      armed.current = false;
    };

    const onTouchMove = (e) => {
      if (!pulling.current || refreshingRef.current) return;
      const dy = e.touches[0].clientY - startY.current;
      const dx = e.touches[0].clientX - startX.current;

      if (!armed.current) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
          pulling.current = false; // horizontal gesture, ignore
          return;
        }
        if (dy > 8 && Math.abs(dy) > Math.abs(dx) && atTop()) {
          armed.current = true;
        } else if (dy < -8) {
          pulling.current = false;
          return;
        } else {
          return;
        }
      }
      if (!armed.current) return;
      if (!atTop()) { setPull(0); return; }

      const damped = Math.min(maxPull, dy * 0.45);
      setPull(damped);
      if (damped > 0 && e.cancelable) {
        e.preventDefault(); // prevent native overscroll bounce while pulling
      }
    };

    const onTouchEnd = () => { finish(); };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [onRefresh, enabled]);

  const status = refreshing ? 'Actualisation…' : done ? 'À jour' : (pullY >= threshold ? 'Relâchez pour actualiser' : 'Tirez pour actualiser');
  const progress = Math.min(1, pullY / threshold);

  return html`
    <div className=${'ptr-wrap ' + (className || '')}>
      <div
        className="ptr-indicator"
        style=${{ height: pullY + 'px', opacity: pullY > 0 || refreshing || done ? 1 : 0 }}
        aria-hidden="true"
      >
        <div className="ptr-indicator-inner">
          <span className=${'ptr-icon ' + (refreshing ? 'is-spinning' : '')} style=${{ transform: refreshing ? 'none' : 'rotate(' + (progress * 180) + 'deg)' }}>
            <${Icon} icon=${done ? CheckCircle2 : RefreshCw} size=${20} stroke=${1.75} />
          </span>
          <span className="ptr-label">${status}</span>
        </div>
      </div>
      <div className=${'ptr-scroll ' + (className || '')} ref=${scrollRef}>
        ${children}
      </div>
    </div>
  `;
}

/* ----------------------------------------------------------
   App shell
   ---------------------------------------------------------- */
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'caisse', label: 'Caisse', icon: Wallet },
  { id: 'comptoir', label: 'Comptoir', icon: ShoppingCart },
  { id: 'commandes', label: 'Commandes', icon: ClipboardList },
  { id: 'tables', label: 'Tables', icon: RestaurantTableIcon },
  { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'stocks', label: 'Stocks', icon: Package },
  { id: 'rapports', label: 'Rapports', icon: BarChart3 },
  { id: 'settings', label: 'Réglages', icon: Settings },
];

const MOBILE_NAV = ['dashboard', 'comptoir', 'commandes', 'tables', 'caisse'];
const EXTRA_ROUTES = ['notifications'];
const isKnownRoute = (id) => NAV_ITEMS.some(n => n.id === id) || EXTRA_ROUTES.includes(id);

const ROUTE_KEY = tenantKey('route_v1');
function getInitialRoute() {
  try {
    const saved = localStorage.getItem(ROUTE_KEY);
    if (saved && isKnownRoute(saved)) return saved;
  } catch (e) { reportAppError('Lecture de la route sauvegardée impossible.', e); }
  const hash = String(window.location.hash || '').replace(/^#/, '');
  if (hash && isKnownRoute(hash)) return hash;
  return 'dashboard';
}

function AdminLogin() {
  const restaurantId = getRestaurantId();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    const identifier = username.trim().toLowerCase();
    const email = identifier === 'admin' ? ADMIN_EMAIL : identifier;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Identifiant ou mot de passe incorrect.');
      return;
    }
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (_) {
      setError('Identifiant ou mot de passe incorrect.');
      setPassword('');
    } finally {
      setBusy(false);
    }
  };

  return html`
    <main className="auth-screen">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-brand"><span className="auth-brand-mark">R</span><span>RestoPilot</span></div>
        <p className="auth-eyebrow">ESPACE RESTAURANT${restaurantId !== DEFAULT_RESTAURANT_ID ? ' · ' + restaurantId.toUpperCase() : ''}</p>
        <h1 id="auth-title">Connexion administrateur</h1>
        <p className="auth-description">Connecte-toi pour accéder aux commandes, aux stocks et aux données synchronisées.</p>
        <form className="auth-form" onSubmit=${submit}>
          <label htmlFor="admin-username">Identifiant ou e-mail</label>
          <input id="admin-username" name="username" autoComplete="username" value=${username} onInput=${e => setUsername(e.target.value)} required />
          <label htmlFor="admin-password">Mot de passe</label>
          <input id="admin-password" name="password" type="password" autoComplete="current-password" value=${password} onInput=${e => setPassword(e.target.value)} required />
          ${error ? html`<p className="auth-error" role="alert">${error}</p>` : null}
          <button className="auth-submit" type="submit" disabled=${busy}>${busy ? 'Connexion…' : 'Se connecter'}</button>
        </form>
        <p className="auth-footnote">Données protégées et synchronisées avec Firebase.</p>
      </section>
    </main>
  `;
}

function FirebaseAdminGate() {
  const [user, setUser] = useState(undefined);
  const [ready, setReady] = useState(false);
  const [suspended, setSuspended] = useState(false);
  const [denied, setDenied] = useState('');
  const restaurantId = getRestaurantId();

  useEffect(() => onAuthStateChanged(auth, async currentUser => {
    if (!currentUser) {
      stopFirestoreSync();
      setUser(null);
      setDenied('');
      setSuspended(false);
      setReady(true);
      return;
    }
    const superAdminMode = new URLSearchParams(window.location.search).has('superadmin');
    const isPlatformAdmin = currentUser.uid === ADMIN_UID;
    if (superAdminMode) {
      stopFirestoreSync();
      if (!isPlatformAdmin) {
        setDenied('superadmin');
        setSuspended(false);
        setUser(currentUser);
        setReady(true);
        return;
      }
      setDenied('');
      setSuspended(false);
      setUser(currentUser);
      setReady(true);
      return;
    }
    setReady(false);
    if (!isPlatformAdmin) {
      const emailKey = memberEmailKey(currentUser.email);
      let allowed = false;
      let checkFailed = false;
      try {
        allowed = !!emailKey && (await getDoc(doc(db, 'restaurants', restaurantId, 'members', emailKey))).exists();
      } catch (error) {
        checkFailed = true;
        console.warn('[RestoPilot] Vérification des droits d’accès impossible.', error);
      }
      if (!allowed) {
        stopFirestoreSync();
        setDenied(checkFailed ? 'check' : 'restaurant');
        setSuspended(false);
        setUser(currentUser);
        setReady(true);
        return;
      }
    }
    try {
      const statusDoc = await getDoc(doc(db, 'platform', 'directory', 'restaurants', restaurantId));
      if (statusDoc.exists() && statusDoc.data().status === 'suspendu') {
        stopFirestoreSync(); setSuspended(true); setDenied(''); setUser(currentUser); setReady(true); return;
      }
    } catch (error) { console.warn('[RestoPilot] Vérification du statut restaurant impossible.', error); }
    setSuspended(false);
    setDenied('');
    try {
      await startFirestoreSync(db, currentUser, restaurantId);
      PRODUCTS = loadProducts();
      saveProducts(PRODUCTS);
      TABLES = loadTables();
      saveTables(TABLES);
      saveSettings(loadSettings());
    } catch (error) {
      reportAppError('Synchronisation Firebase indisponible, utilisation des données locales.', error);
    }
    setUser(currentUser);
    setReady(true);
  }), [restaurantId]);

  if (!ready || user === undefined) return html`<main className="auth-screen"><p className="auth-loading">Chargement de RestoPilot…</p></main>`;
  if (!user) return html`<${AdminLogin} />`;
  if (denied) {
    const titles = {
      superadmin: 'Accès réservé',
      restaurant: 'Accès non autorisé',
      check: 'Vérification impossible',
    };
    const messages = {
      superadmin: 'Le portail plateforme est réservé au compte super administrateur.',
      restaurant: `Ce compte n’a pas accès à l’espace du restaurant « ${restaurantId} ». Demandez au gérant de vous ajouter à la liste des membres du restaurant.`,
      check: 'Impossible de vérifier vos droits d’accès pour le moment. Vérifiez votre connexion puis rechargez la page.',
    };
    return html`<main className="auth-screen"><section className="auth-card"><div className="auth-brand"><span className="auth-brand-mark">R</span><span>RestoPilot</span></div><p className="auth-eyebrow">ACCÈS RESTREINT</p><h1>${titles[denied] || 'Accès refusé'}</h1><p className="auth-description">${messages[denied] || ''}</p><button className="auth-submit" onClick=${() => signOut(auth)}>Se déconnecter</button></section></main>`;
  }
  if (new URLSearchParams(window.location.search).has('superadmin')) return html`<${SuperAdminPortal} />`;
  if (suspended) return html`<main className="auth-screen"><section className="auth-card"><div className="auth-brand"><span className="auth-brand-mark">R</span><span>RestoPilot</span></div><p className="auth-eyebrow">ACCÈS SUSPENDU</p><h1>Compte restaurant suspendu</h1><p className="auth-description">L’accès à cet espace a été suspendu par l’administrateur de la plateforme. Contacte le support RestoPilot pour rétablir l’accès.</p><button className="auth-submit" onClick=${() => signOut(auth)}>Se déconnecter</button></section></main>`;
  return html`<${App} />`;
}

function normalizeMemberEmailList(value) {
  return [...new Set(String(value || '').split(/[\s,;]+/).map(memberEmailKey).filter(email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))];
}

function SuperAdminPortal() {
  const dialog = useDialog();
  const [restaurants, setRestaurants] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [planFilter, setPlanFilter] = useState('tous');
  const [editing, setEditing] = useState(null);
  const [editingMembers, setEditingMembers] = useState('');
  const [membersBusy, setMembersBusy] = useState(false);
  const [form, setForm] = useState({ id: '', name: '', email: '', password: '', plan: 'Essentiel' });
  useEffect(() => {
    const directory = collection(db, 'platform', 'directory', 'restaurants');
    const stop = onSnapshot(directory, snap => {
      setRestaurants(snap.docs.map(item => ({ id: item.id, ...item.data() })).sort((a, b) => String(a.name).localeCompare(String(b.name), 'fr')));
      if (!snap.docs.some(item => item.id === 'restopilot')) {
        const settings = loadSettings();
        setDoc(doc(db, 'platform', 'directory', 'restaurants', 'restopilot'), {
          name: settings.restaurantName || 'RestoPilot', email: '', plan: 'Essentiel', status: 'actif',
          updatedAt: serverTimestamp(), migratedFromExistingApp: true,
        }, { merge: true }).catch(e => setError('Import du restaurant existant impossible : ' + e.message));
        const adminKey = memberEmailKey(ADMIN_EMAIL);
        setDoc(doc(db, 'restaurants', 'restopilot', 'members', adminKey), {
          email: adminKey, role: 'owner', updatedAt: serverTimestamp(),
        }, { merge: true }).catch(e => setError('Création du membre administrateur impossible : ' + e.message));
      }
    }, e => setError('Chargement impossible : ' + e.message));
    return stop;
  }, []);
  const save = async event => {
    event.preventDefault(); setError(''); setBusy(true);
    const id = form.id.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
    if (!id || !form.name.trim()) { setError('Ajoute un identifiant et un nom de restaurant.'); setBusy(false); return; }
    const contactEmail = memberEmailKey(form.email);
    const validContactEmail = contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail);
    const password = String(form.password || '');
    if (password && !validContactEmail) { setError('Renseigne l’e-mail administrateur pour créer le compte.'); setBusy(false); return; }
    if (password && password.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères.'); setBusy(false); return; }
    try {
      if (password) {
        try {
          await createUserWithEmailAndPassword(qrAuth, contactEmail, password);
          await signOut(qrAuth);
        } catch (authError) {
          if (authError?.code !== 'auth/email-already-in-use') throw authError;
        }
      }
      await setDoc(doc(db, 'platform', 'directory', 'restaurants', id), { name: form.name.trim(), email: form.email.trim(), plan: form.plan, status: 'actif', createdAt: serverTimestamp(), updatedAt: serverTimestamp() }, { merge: true });
      if (validContactEmail) {
        await setDoc(doc(db, 'restaurants', id, 'members', contactEmail), { email: contactEmail, role: 'owner', updatedAt: serverTimestamp() }, { merge: true });
      }
      const initialSettings = {
        ...DEFAULT_SETTINGS,
        restaurantName: form.name.trim(),
        phone: '',
        socials: { ...DEFAULT_SETTINGS.socials },
        loyalty: { ...DEFAULT_SETTINGS.loyalty },
      };
      await setDoc(doc(db, 'restaurants', id, 'localData', tenantKey('settings_v1', id)), {
        value: JSON.stringify(initialSettings), updatedAt: serverTimestamp(), updatedBy: ADMIN_UID,
      }, { merge: true });
      setForm({ id: '', name: '', email: '', password: '', plan: 'Essentiel' });
    }
    catch (e) { setError('Enregistrement refusé : ' + e.message); } finally { setBusy(false); }
  };
  const toggle = async restaurant => {
    const nextStatus = restaurant.status === 'suspendu' ? 'actif' : 'suspendu';
    const confirmed = await dialog.confirm({
      title: nextStatus === 'suspendu' ? 'Suspendre le restaurant ?' : 'Réactiver le restaurant ?',
      message: nextStatus === 'suspendu'
        ? `« ${restaurant.name} » ne sera plus accessible à ses équipes jusqu’à sa réactivation.`
        : `« ${restaurant.name} » redeviendra accessible à ses équipes.`,
      confirmLabel: nextStatus === 'suspendu' ? 'Suspendre' : 'Réactiver',
      tone: nextStatus === 'suspendu' ? 'danger' : 'default',
    });
    if (!confirmed) return;
    try {
      await setDoc(doc(db, 'platform', 'directory', 'restaurants', restaurant.id), { status: nextStatus, updatedAt: serverTimestamp() }, { merge: true });
    } catch (e) { setError('Mise à jour refusée : ' + e.message); }
  };
  const openEdit = async restaurant => {
    setError('');
    setEditing({ id: restaurant.id, name: restaurant.name || '', email: restaurant.email || '', plan: restaurant.plan || 'Essentiel' });
    setEditingMembers('');
    setMembersBusy(true);
    try {
      const snap = await getDocs(collection(db, 'restaurants', restaurant.id, 'members'));
      const emails = snap.docs.map(item => item.id);
      if (!emails.length && restaurant.email) emails.push(memberEmailKey(restaurant.email));
      setEditingMembers(emails.join(', '));
    } catch (e) {
      setError('Lecture des membres impossible : ' + e.message);
    } finally {
      setMembersBusy(false);
    }
  };
  const updateRestaurant = async event => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const id = editing.id;
      const contactEmail = memberEmailKey(editing.email);
      await setDoc(doc(db, 'platform', 'directory', 'restaurants', id), { name: editing.name.trim(), email: editing.email.trim(), plan: editing.plan, updatedAt: serverTimestamp() }, { merge: true });
      const desired = new Set(normalizeMemberEmailList(editingMembers));
      if (contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) desired.add(contactEmail);
      const currentSnap = await getDocs(collection(db, 'restaurants', id, 'members'));
      const current = new Set(currentSnap.docs.map(item => item.id));
      for (const email of desired) {
        if (!current.has(email)) {
          await setDoc(doc(db, 'restaurants', id, 'members', email), { email, role: 'owner', updatedAt: serverTimestamp() }, { merge: true });
        }
      }
      for (const email of current) {
        if (!desired.has(email)) await deleteDoc(doc(db, 'restaurants', id, 'members', email));
      }
      setEditing(null);
    } catch (e) { setError('Modification refusée : ' + e.message); } finally { setBusy(false); }
  };
  const remove = async restaurant => {
    const confirmed = await dialog.confirm({
      title: 'Supprimer le restaurant ?',
      message: `La fiche « ${restaurant.name} » sera définitivement supprimée de la console plateforme.`,
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    try {
      await deleteDoc(doc(db, 'platform', 'directory', 'restaurants', restaurant.id));
    } catch (e) { setError('Suppression refusée : ' + e.message); }
  };
  const visibleRestaurants = restaurants.filter(r => `${r.name} ${r.id} ${r.email || ''}`.toLowerCase().includes(query.toLowerCase()) && (statusFilter === 'tous' || (r.status || 'actif') === statusFilter) && (planFilter === 'tous' || (r.plan || 'Essentiel') === planFilter));
  const formatDate = value => value?.toDate ? value.toDate().toLocaleDateString('fr-FR') : '—';
  const appBaseUrl = window.location.origin + window.location.pathname;
  return html`<main className="superadmin-page"><header className="superadmin-header"><div><div className="auth-brand"><span className="auth-brand-mark">R</span><span>RestoPilot</span></div><p className="auth-eyebrow">CONSOLE PLATEFORME</p><h1>Gestion des restaurants</h1><p className="auth-description">Gère les établissements inscrits sur RestoPilot.</p></div><button className="btn btn-secondary" onClick=${() => { window.history.replaceState({}, '', window.location.pathname); window.location.reload(); }}>Quitter le portail</button></header>
    <section className="superadmin-stats"><article><span>Établissements</span><strong>${restaurants.length}</strong></article><article><span>Actifs</span><strong>${restaurants.filter(r => r.status !== 'suspendu').length}</strong></article><article><span>Suspendus</span><strong>${restaurants.filter(r => r.status === 'suspendu').length}</strong></article></section>
    <section className="superadmin-card"><h2>Ajouter un restaurant</h2><form className="superadmin-form" onSubmit=${save}><label>Identifiant<input required value=${form.id} onInput=${e => setForm({ ...form, id: e.target.value })} placeholder="restaurant-kinshasa" /></label><label>Nom<input required value=${form.name} onInput=${e => setForm({ ...form, name: e.target.value })} placeholder="Le Comptoir" /></label><label>Courriel de contact (accès administrateur)<input type="email" value=${form.email} onInput=${e => setForm({ ...form, email: e.target.value })} placeholder="contact@restaurant.cd" /></label><label>Mot de passe administrateur (optionnel, crée le compte Firebase)<input type="password" autoComplete="new-password" value=${form.password} onInput=${e => setForm({ ...form, password: e.target.value })} placeholder="6 caractères minimum" /></label><label>Offre<select value=${form.plan} onChange=${e => setForm({ ...form, plan: e.target.value })}><option>Essentiel</option><option>Pro</option><option>Entreprise</option></select></label><button className="auth-submit" disabled=${busy}>${busy ? 'Enregistrement…' : 'Ajouter le restaurant'}</button></form>${error ? html`<p className="auth-error" role="alert">${error}</p>` : null}</section>
    <section className="superadmin-card"><div className="superadmin-list-head"><h2>Établissements</h2><span>${visibleRestaurants.length} affiché(s) · ${restaurants.length} au total</span></div><div className="superadmin-filters"><input aria-label="Rechercher un restaurant" placeholder="Rechercher nom, identifiant ou courriel" value=${query} onInput=${e => setQuery(e.target.value)} /><select aria-label="Filtrer par état" value=${statusFilter} onChange=${e => setStatusFilter(e.target.value)}><option value="tous">Tous les états</option><option value="actif">Actifs</option><option value="suspendu">Suspendus</option></select><select aria-label="Filtrer par offre" value=${planFilter} onChange=${e => setPlanFilter(e.target.value)}><option value="tous">Toutes les offres</option><option>Essentiel</option><option>Pro</option><option>Entreprise</option></select></div>${visibleRestaurants.length ? html`<div className="superadmin-table-wrap"><table className="superadmin-table"><thead><tr><th>Restaurant</th><th>Contact</th><th>Offre</th><th>État</th><th>Créé · modifié</th><th>Actions</th></tr></thead><tbody>${visibleRestaurants.map(r => html`<tr><td><strong>${r.name || r.id}</strong><small>${r.id}</small></td><td>${r.email || '—'}</td><td>${r.plan || 'Essentiel'}</td><td><span className=${'superadmin-status ' + (r.status === 'suspendu' ? 'is-suspended' : '')}>${r.status || 'actif'}</span></td><td>${formatDate(r.createdAt)} · ${formatDate(r.updatedAt)}</td><td><div className="superadmin-actions"><button className="btn btn-secondary" onClick=${() => openEdit(r)}>Modifier</button><button className="btn btn-secondary" onClick=${() => toggle(r)}>${r.status === 'suspendu' ? 'Réactiver' : 'Suspendre'}</button><button className="btn btn-secondary" onClick=${() => remove(r)}>Supprimer</button></div></td></tr>`)}</tbody></table></div>` : html`<p className="superadmin-empty">${restaurants.length ? 'Aucun résultat avec ces filtres.' : 'Aucun restaurant enregistré pour l’instant.'}</p>`}</section>
    ${editing ? html`<div className="modal-backdrop"><section className="superadmin-card superadmin-edit" role="dialog" aria-modal="true" aria-labelledby="superadmin-edit-title"><h2 id="superadmin-edit-title">Modifier ${editing.name}</h2><form className="superadmin-form" onSubmit=${updateRestaurant}><label>Nom<input required value=${editing.name} onInput=${e => setEditing({ ...editing, name: e.target.value })} /></label><label>Courriel de contact (accès administrateur)<input type="email" value=${editing.email} onInput=${e => setEditing({ ...editing, email: e.target.value })} /></label><label>Accès autorisés (e-mails séparés par des virgules)<input value=${editingMembers} disabled=${membersBusy} onInput=${e => setEditingMembers(e.target.value)} placeholder="gerant@resto.cd, staff@resto.cd" /></label><label>Offre<select value=${editing.plan} onChange=${e => setEditing({ ...editing, plan: e.target.value })}><option>Essentiel</option><option>Pro</option><option>Entreprise</option></select></label><p className="superadmin-note">Lien de l’espace restaurant : ${appBaseUrl}?restaurant=${editing.id}<br />Les membres sans compte doivent être créés dans Firebase Authentication (ou via le mot de passe à la création du restaurant).</p><div className="superadmin-actions"><button type="button" className="btn btn-secondary" onClick=${() => setEditing(null)}>Annuler</button><button className="auth-submit" disabled=${busy || membersBusy}>Enregistrer</button></div></form></section></div>` : null}
    <p className="superadmin-note">Connecté avec le compte administrateur Firebase autorisé.</p></main>`;
}

function App() {
  const [route, setRoute] = useState(getInitialRoute);
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile/tablet drawer
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // desktop
  const [orders, setOrders] = useState(() => loadOrders());
  const [tables, setTables] = useState(() => loadTables());
  const [preferences, setPreferences] = useState(() => loadPreferences());
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [cart, setCart] = useState([]);
  const [cartOpenMobile, setCartOpenMobile] = useState(false);
  const [cashEntries, setCashEntries] = useState(() => loadCashEntries());
  const [settings, setSettings] = useState(() => loadSettings());
  const [refreshKey, setRefreshKey] = useState(0);
  const [catalogVersion, setCatalogVersion] = useState(0);
  const [lastSync, setLastSync] = useState(new Date());
  const [toast, setToast] = useState(null);
  const [orderAlert, setOrderAlert] = useState(null);
  const [paymentConfirmation, setPaymentConfirmation] = useState(null);
  const [notifPermission, setNotifPermission] = useState(getDesktopNotificationsPermission);
  const [notifOpen, setNotifOpen] = useState(false);
  const notificationPermissionRequestRef = useRef(null);
  const seenOrderVersionsRef = useRef(new Map(orders.map(order => [order.id, order.updatedAt || order.createdAt || ''])));

  useEffect(() => {
    const activateAlerts = () => {
      unlockOrderSound();
    };
    window.addEventListener('pointerdown', activateAlerts);
    window.addEventListener('keydown', activateAlerts);
    return () => {
      window.removeEventListener('pointerdown', activateAlerts);
      window.removeEventListener('keydown', activateAlerts);
    };
  }, []);

  useEffect(() => {
    const syncPermission = () => {
      setNotifPermission(getDesktopNotificationsPermission());
    };
    window.addEventListener('focus', syncPermission);
    document.addEventListener('visibilitychange', syncPermission);
    return () => {
      window.removeEventListener('focus', syncPermission);
      document.removeEventListener('visibilitychange', syncPermission);
    };
  }, []);


  useEffect(() => { setSidebarOpen(false); setCartOpenMobile(false); }, [route]);
  useEffect(() => {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(preferences)); }
    catch (error) { reportAppError('Sauvegarde des préférences impossible.', error); }
  }, [preferences]);
  useEffect(() => {
    document.documentElement.classList.toggle('compact-mode', !!preferences.compactMode);
  }, [preferences.compactMode]);
  useEffect(() => { setSettings(loadSettings()); }, [refreshKey]);
  useEffect(() => { saveOrders(orders); }, [orders]);
  useEffect(() => { TABLES = tables; saveTables(tables); }, [tables]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.duration || (toast.prominent ? 4200 : 3200));
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!orderAlert) return;
    const onKey = (e) => { if (e.key === 'Escape') setOrderAlert(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [orderAlert]);

  // Receive QR menu orders in admin (same browser/device) in real time.
  useEffect(() => {
    if (!preferences.sync) return;
    const onIncoming = (rawOrder, announce = true) => {
      if (!rawOrder || !rawOrder.id) return;
      const rawVersion = rawOrder.updatedAt || rawOrder.createdAt || '';
      const knownVersion = seenOrderVersionsRef.current.get(rawOrder.id);
      const existingBefore = loadOrders().find(existing => existing.id === rawOrder.id) || null;
      const existingVersionBefore = existingBefore ? (existingBefore.updatedAt || existingBefore.createdAt || '') : '';
      // Preserve the prices agreed when the order was first accepted, but never
      // trust prices that only exist in a freshly submitted client payload.
      const priceReference = (knownVersion !== undefined || (existingBefore && existingVersionBefore !== rawVersion))
        ? existingBefore
        : null;
      const order = sanitizeIncomingQrOrder(rawOrder, priceReference, PRODUCTS);
      if (!order) return;
      if (loadDeletedOrderIds().has(order.id)) return;
      const version = order.updatedAt || order.createdAt || '';
      const previousVersion = seenOrderVersionsRef.current.get(order.id);
      if (previousVersion === version) return;
      const existingOrder = loadOrders().find(existing => existing.id === order.id);
      const existingVersion = existingOrder ? (existingOrder.updatedAt || existingOrder.createdAt || '') : '';
      if (existingOrder && existingVersion === version) {
        seenOrderVersionsRef.current.set(order.id, version);
        return;
      }
      const incomingTime = new Date(order.updatedAt || order.createdAt || 0).getTime();
      const existingTime = new Date(existingOrder?.updatedAt || existingOrder?.createdAt || 0).getTime();
      // A stale replay (older than the local version) must never override a newer
      // local status or trigger a notification.
      if (existingOrder && incomingTime && existingTime && incomingTime < existingTime) return;
      // A client cannot edit a paid or cancelled order: its stock and points have
      // already been settled, so a late remote edit must not change them again.
      if (existingOrder && (existingOrder.status === 'paid' || existingOrder.status === 'cancelled')) {
        seenOrderVersionsRef.current.set(order.id, version);
        return;
      }
      const isClientEdit = previousVersion !== undefined && order.note === 'Commande modifiée par le client';
      const isFreshClientEdit = !!existingOrder && order.note === 'Commande modifiée par le client' && incomingTime > existingTime;
      const alreadyApplied = hasInventoryBeenApplied(order);
      let inventoryApplied = alreadyApplied;
      if (order.status !== 'paid' && order.status !== 'cancelled' && Array.isArray(order.lines) && !alreadyApplied && (!existingOrder || isFreshClientEdit)) {
        PRODUCTS = applyInventoryDelta(order.lines, isFreshClientEdit ? (existingOrder.lines || []) : []);
        markInventoryApplied(order);
        inventoryApplied = true;
        setCatalogVersion(value => value + 1);
      }
      const storedOrder = inventoryApplied ? withInventoryApplied(order) : order;
      seenOrderVersionsRef.current.set(order.id, version);
      saveQrOrder(storedOrder);
      setOrders(prev => {
        const next = prev.some(existing => existing.id === order.id)
          ? prev.map(existing => existing.id === order.id ? { ...existing, ...storedOrder, status: existing.status !== 'new' && order.status === 'new' ? existing.status : order.status } : existing)
          : [storedOrder, ...prev];
        return mergeQrOrders(next).slice(0, ORDER_HISTORY_LIMIT);
      });
      if (announce) {
        const detail = order.table + ' · ' + order.items + ' article' + (order.items > 1 ? 's' : '') + ' · ' + formatEur(order.total);
        const title = (isClientEdit ? 'Commande QR modifiée ' : 'Nouvelle commande QR ') + order.id;
        setNotifications(prev => [{
          id: 'n-qr-' + order.id + '-' + version,
          type: 'order',
          title,
          desc: detail,
          time: 'À l’instant',
          read: false
        }, ...prev].slice(0, 30));
        if (preferences.notifyOrders) {
          setOrderAlert({
            id: order.id + '-' + version,
            title: isClientEdit ? 'Commande modifiée' : 'Nouvelle commande',
            detail,
            table: order.table || 'Commande',
            total: formatEur(order.total),
            time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}),
            edited: !!isClientEdit
          });
          showToast(isClientEdit ? 'Commande QR modifiée (' + order.table + ')' : 'Commande QR reçue (' + order.table + ')', 'success', { title: isClientEdit ? 'Mise à jour commande' : 'Nouvelle commande' });
          playOrderSound();
          notifyDesktopOrder(title, detail);
        }
        setLastSync(new Date());
      }
    };

    let bc;
    try {
      bc = new BroadcastChannel('restopilot-orders');
      bc.onmessage = (e) => {
        if (e.data && e.data.type === 'qr-order') onIncoming(e.data.order);
        if (e.data && e.data.type === 'qr-order-delete' && e.data.id) {
          setOrders(prev => prev.filter(o => o.id !== e.data.id));
          setLastSync(new Date());
        }
        if (e.data && e.data.type === 'qr-order-status' && e.data.id) setOrders(prev => prev.map(o => o.id === e.data.id ? { ...o, status: e.data.status } : o));
        if (e.data && e.data.type === 'qr-order-cancel' && e.data.id) setOrders(prev => prev.map(o => o.id === e.data.id ? { ...o, status: 'cancelled' } : o));
      };
    } catch (e) {
      bc = null;
    }

    const onStorage = (e) => {
      if (e.key === QR_ORDERS_KEY) {
        let storedQrOrders = [];
        try { storedQrOrders = JSON.parse(e.newValue || '[]'); } catch (err) {}
        if (Array.isArray(storedQrOrders)) storedQrOrders.filter(isQrMenuOrder).forEach(order => onIncoming(order, order.status === 'new'));
        setOrders(prev => mergeQrOrders(prev));
        setLastSync(new Date());
      }
      if (e.key === ORDERS_KEY) {
        let stored = null;
        if (e.newValue) { try { stored = JSON.parse(e.newValue); } catch (err) {} }
        setOrders(stored ? mergeQrOrders(stored) : prev => mergeQrOrders(prev));
        setLastSync(new Date());
      }
      if (e.key === TABLES_KEY) { const next = loadTables(); TABLES = next; setTables(next); }
      if (e.key === CASH_KEY) setCashEntries(loadCashEntries());
      if (e.key === PRODUCTS_KEY) { PRODUCTS = loadProducts(); setRefreshKey(k => k + 1); }
      if (e.key === STOCK_KEY || e.key === SETTINGS_KEY) setRefreshKey(k => k + 1);
    };
    window.addEventListener('storage', onStorage);

    let initialQrSnapshot = true;
    const stopQrInbox = onSnapshot(collection(db, 'restaurants', getRestaurantId(), 'qrInbox'), snapshot => {
      snapshot.docChanges().forEach(change => {
        if (change.type === 'removed') return;
        const order = change.doc.data();
        if (order && order.status === 'new') onIncoming(order, !initialQrSnapshot);
      });
      initialQrSnapshot = false;
    }, error => {
      console.warn('[RestoPilot] Réception Firestore des commandes QR impossible.', error);
      window.dispatchEvent(new CustomEvent('restopilot:sync-error'));
    });

    // Initial merge in case an order arrived before admin opened
    setOrders(prev => mergeQrOrders(prev));

    return () => {
      if (bc) bc.close();
      window.removeEventListener('storage', onStorage);
      stopQrInbox();
    };
  }, [preferences.sync, preferences.notifyOrders]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const newOrderCount = orders.filter(order => order.status === 'new').length;
  const activeOrderCount = orders.filter(isActiveOrder).length;

  const showToast = (msg, tone = 'success', opts = {}) => setToast({ msg, tone, id: Date.now() + Math.random(), title: opts.title || '', icon: opts.icon || null, prominent: !!opts.prominent, duration: Number(opts.duration) || 0 });

  const refreshData = useCallback(async (sourceLabel) => {
    setOrders(prev => mergeQrOrders(prev));
    setCashEntries(loadCashEntries());
    setLastSync(new Date());
    setRefreshKey(k => k + 1);
    showToast(sourceLabel ? 'Données actualisées (' + sourceLabel + ')' : 'Données actualisées', 'success');
  }, []);

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })));

  const addToCart = (product) => {
    const line = cart.find(item => item.id === product.id);
    if (line && line.qty >= Number(product.stock || 0)) { showToast('Stock insuffisant pour ' + product.name + '.', 'warning'); return; }
    if (!line && Number(product.stock || 0) <= 0) { showToast(product.name + ' est indisponible.', 'warning'); return; }
    setCart(prev => {
      const found = prev.find(l => l.id === product.id);
      if (found) return prev.map(l => l.id === product.id ? { ...l, qty: l.qty + 1 } : l);
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1, emoji: product.emoji }];
    });
  };
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(line => {
      if (line.id !== id) return line;
      const product = PRODUCTS.find(p => p.id === id);
      const available = product ? Math.max(0, Number(product.stock) || 0) : Infinity;
      return { ...line, qty: Math.min(available, line.qty + delta) };
    }).filter(l => l.qty > 0));
  };
  const clearCart = () => setCart([]);
  const cartTotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);

  const placeOrder = (details = {}) => {
    if (cart.length === 0) return;
    const paid = (details.paymentStatus || 'new') === 'paid';
    if (paid && !getOpenCashSession()) {
      showToast('Ouvrez une session de caisse avant d’encaisser.', 'warning', { title: 'Caisse fermée' });
      return { blocked: true };
    }
    const now = new Date();
    const saleType = details.saleType || 'table'; // 'client' | 'table'
    const table = saleType === 'table' ? (details.table || 'Table') : 'Comptoir';
    const channel = 'Comptoir';
    const requestedPoints = paid && saleType === 'client' ? Math.max(0, Math.floor(Number(details.pointsRedeemed) || 0)) : 0;
    const pointsRedeemed = details.phone ? Math.min(requestedPoints, customerPointsBalance(details.phone), Math.floor(cartTotal)) : 0;
    const bonusUsed = moneyFromPoints(pointsRedeemed);
    const amountDue = Math.max(0, cartTotal - bonusUsed);
    const earnedPoints = paid && saleType === 'client' ? pointsForAmount(amountDue) : 0;
    const customer = saleType === 'client' && details.phone
      ? (upsertCustomer({ phone: details.phone, name: details.name || '', addPoints: earnedPoints, incrementVisit: paid }) || { phone: normalizePhone(details.phone), name: (details.name || '').trim(), points: earnedPoints })
      : (details.customerName || details.phone ? { name: String(details.customerName || details.name || '').trim(), phone: normalizePhone(details.phone || '') } : null);
    if (paid && pointsRedeemed > 0) adjustCustomerPoints(details.phone, details.name || customer?.name, -pointsRedeemed);

    const newOrder = {
      id: createOrderNumber(now),
      table,
      items: cartCount,
      total: amountDue,
      subtotalBeforeBonus: cartTotal,
      bonusUsed,
      pointsRedeemed,
      status: details.paymentStatus || 'new',
      paymentMethod: details.paymentMethod || 'Espèces',
      time: now.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}),
      channel,
      note: saleType === 'client' ? 'Vente client comptoir' : 'Vente table comptoir',
      lines: cart.map(l => ({ name: l.name, qty: l.qty, price: l.price })),
      customer: customer ? { name: customer.name || '', phone: customer.phone || '' } : null,
      saleType,
      vatRate: getVatRate(),
      pointsEarned: saleType === 'client' ? earnedPoints : 0,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      ...(paid ? { paidAt: now.toISOString() } : {}),
    };
    applyInventoryDelta(newOrder.lines);
    setCatalogVersion(v => v + 1);
    setOrders(prev => {
      const next = [newOrder, ...prev].slice(0, ORDER_HISTORY_LIMIT);
      saveOrders(next);
      return next;
    });
    saveQrOrder(newOrder); // conserve la compatibilité avec le store QR fusionné

    // If encaissement direct, record cash entry
    if (paid) {
      const method = details.paymentMethod || 'Espèces';
      const entry = {
        id: 'K' + Date.now().toString().slice(-7),
        type: 'in',
        label: 'Encaissement ' + newOrder.id + ' (' + table + ')',
        amount: amountDue,
        method,
        source: 'comptoir',
        orderId: newOrder.id,
        sessionId: getOpenCashSession()?.id || null,
        time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}),
        date: new Date().toISOString(),
      };
      setCashEntries(prev => {
        const next = [entry, ...prev].slice(0, 300);
        saveCashEntries(next);
        return next;
      });
      if (preferences.autoPrint) printReceiptAutomatically(newOrder);
    }

    setNotifications(prev => [{
      id: 'n-order-' + newOrder.id,
      type: 'order',
      title: 'Nouvelle commande comptoir ' + newOrder.id,
      desc: (newOrder.customer?.name ? newOrder.customer.name + ' · ' : '') + newOrder.table + ' · ' + newOrder.items + ' article' + (newOrder.items > 1 ? 's' : '') + ' · ' + formatEur(newOrder.total),
      time: 'À l’instant',
      read: false
    }, ...prev].slice(0, 30));
    if (preferences.notifyOrders) {
      playOrderSound();
      notifyDesktopOrder('Nouvelle commande comptoir ' + newOrder.id, (newOrder.customer?.name ? newOrder.customer.name + ' · ' : '') + newOrder.table + ' · ' + formatEur(newOrder.total));
    }

    setCart([]);
    if (paid) {
      setPaymentConfirmation(newOrder);
      window.setTimeout(() => {
        setPaymentConfirmation(current => current?.id === newOrder.id ? null : current);
      }, 2700);
    }
    if (!paid) {
      setCartOpenMobile(false);
      showToast('Commande ' + newOrder.id + ' enregistrée', 'success', { title: 'Commande enregistrée' });
      setRoute('commandes');
    }
    return { paid, order: newOrder };
  };

  const updateOrderStatus = (id, status, paymentMethod = 'Espèces', paymentAdjustments = {}) => {
    if (status === 'paid' && !getOpenCashSession()) {
      showToast('Ouvrez une session de caisse avant d’encaisser.', 'warning', { title: 'Caisse fermée' });
      return false;
    }
    const order = orders.find(o => o.id === id);
    if (!order) return false;
    const wasPaid = order.status === 'paid';
    let updated = { ...order, status, updatedAt: new Date().toISOString(), ...(status === 'paid' ? { paidAt: order.paidAt || new Date().toISOString(), paymentMethod } : {}) };
    if (status === 'paid' && !wasPaid) {
      const grossTotal = Math.max(0, Number(paymentAdjustments.subtotalBeforeBonus ?? order.subtotalBeforeBonus ?? order.total) || 0);
      const requestedPoints = Math.max(0, Math.floor(Number(paymentAdjustments.pointsRedeemed) || 0));
      const pointsRedeemed = order.customer?.phone
        ? Math.min(requestedPoints, customerPointsBalance(order.customer.phone, id), Math.floor(grossTotal))
        : 0;
      const bonusUsed = moneyFromPoints(pointsRedeemed);
      const amountDue = Math.max(0, grossTotal - bonusUsed);
      const earnedPoints = order.customer?.phone && order.saleType !== 'table' ? pointsForAmount(amountDue) : 0;
      updated = {
        ...updated,
        ...paymentAdjustments,
        subtotalBeforeBonus: grossTotal,
        total: amountDue,
        bonusUsed,
        pointsRedeemed,
        pointsEarned: earnedPoints,
      };
      if (order.customer?.phone) {
        upsertCustomer({ phone: order.customer.phone, name: order.customer.name, addPoints: 0, incrementVisit: true });
        adjustCustomerPoints(order.customer.phone, order.customer.name, earnedPoints - pointsForOrder(order) - pointsRedeemed);
      }
    }
    const next = orders.map(o => o.id === id ? updated : o);
    setOrders(next);
    saveOrders(next);
    if (loadQrOrders().some(o => o.id === id)) {
      saveQrOrder(updated);
      try { const bc = new BroadcastChannel('restopilot-orders'); bc.postMessage({ type: 'qr-order-status', id, status }); bc.close(); } catch (e) { reportAppError('Diffusion temps réel du statut de commande impossible.', e); }
    }
    if (status === 'paid') {
      const currentCash = loadCashEntries();
      const existingIndex = currentCash.findIndex(e => e.orderId === id);
      if (existingIndex >= 0) {
        const cash = currentCash.map((entry, index) => index === existingIndex ? { ...entry, amount: Number(updated.total) || 0, method: paymentMethod } : entry);
        saveCashEntries(cash);
        setCashEntries(cash);
      } else if (!wasPaid) {
        const entry = { id: 'K' + Date.now().toString().slice(-7), type: 'in', label: 'Encaissement ' + id + ' (' + order.table + ')', amount: Number(updated.total) || 0, method: paymentMethod, source: 'commandes', orderId: id, sessionId: getOpenCashSession()?.id || null, time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}), date: new Date().toISOString() };
        const cash = [entry, ...currentCash].slice(0, 300);
        saveCashEntries(cash);
        setCashEntries(cash);
      }
      if (!wasPaid && preferences.autoPrint) printReceiptAutomatically(updated);
    }
    return true;
  };

  const navTo = (id) => {
    setRoute(id);
    try { localStorage.setItem(ROUTE_KEY, id); } catch (e) { reportAppError('Sauvegarde de la route impossible.', e); }
    if (window.location.hash !== '#' + id) window.location.hash = id;
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    try { localStorage.setItem(ROUTE_KEY, route); } catch (e) { reportAppError('Synchronisation de la route impossible.', e); }
    if (window.location.hash !== '#' + route) window.location.hash = route;
  }, [route]);

  useEffect(() => {
    const onHash = () => {
      const id = String(window.location.hash || '').replace(/^#/, '');
      if (id && isKnownRoute(id)) setRoute(id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const requestNotifPermission = () => {
    if (notificationPermissionRequestRef.current) return notificationPermissionRequestRef.current;
    const pending = ensureDesktopNotificationsPermission().then(res => {
      setNotifPermission(res);
      if (res === 'granted') showToast('Notifications activées pour le comptoir.', 'success', { title: 'Notifications' });
      else if (res === 'denied') showToast('Notifications bloquées dans le navigateur. Autorisez-les dans les réglages du site.', 'danger', { title: 'Notifications' });
      else if (res === 'insecure') showToast('Ouvrez l’application en HTTPS ou sur localhost pour recevoir les notifications Chrome.', 'warning', { title: 'Notifications' });
      else showToast('Notifications non disponibles sur ce navigateur.', 'warning', { title: 'Notifications' });
      return res;
    }).finally(() => { notificationPermissionRequestRef.current = null; });
    notificationPermissionRequestRef.current = pending;
    return pending;
  };

  const pageTitle = (NAV_ITEMS.find(n => n.id === route) || {}).label || (route === 'notifications' ? 'Notifications' : 'RestoPilot');

  return html`
    <div className=${'app ' + (sidebarCollapsed ? 'sidebar-is-collapsed' : '')}>
      <a className="skip-link" href="#main-content">Aller au contenu</a>

      <!-- Sidebar (desktop) -->
      <aside className=${'sidebar ' + (sidebarCollapsed ? 'is-collapsed' : '')} aria-label="Navigation principale">
        <div className="sidebar-top">
          <div className="brand" onClick=${() => navTo('dashboard')} role="button" tabIndex="0" onKeyDown=${(e) => e.key === 'Enter' && navTo('dashboard')}>
            <div className="brand-mark"><${Icon} icon=${Store} size=${22} stroke=${1.75} /></div>
            <div className="brand-name">
              <span className="brand-title">RestoPilot</span>
              <span className="brand-sub">${settings.restaurantName}</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Sections">
          <p className="nav-section-label">Principal</p>
          ${NAV_ITEMS.filter(n => ['dashboard','caisse','comptoir','commandes','tables','menu'].includes(n.id)).map(item => html`
            <button
              key=${item.id}
              className=${'nav-item ' + (route === item.id ? 'is-active' : '')}
              onClick=${() => navTo(item.id)}
              aria-current=${route === item.id ? 'page' : undefined}
              title=${sidebarCollapsed ? item.label : undefined}
            >
              <span className="nav-icon"><${Icon} icon=${item.icon} size=${20} /></span>
              <span className="nav-label">${item.label}</span>
              ${item.id === 'commandes' && newOrderCount > 0 ? html`<span className="nav-new-order-bell" aria-label=${newOrderCount + ' nouvelle(s) commande(s)'}><${Icon} icon=${Bell} size=${16} /></span>` : null}
              ${item.id === 'commandes' && activeOrderCount > 0
                ? html`<span className="nav-badge">${activeOrderCount}</span>`
                : null}
            </button>
          `)}
          <p className="nav-section-label">Gestion</p>
          ${NAV_ITEMS.filter(n => ['clients','stocks','rapports','settings'].includes(n.id)).map(item => html`
            <button
              key=${item.id}
              className=${'nav-item ' + (route === item.id ? 'is-active' : '')}
              onClick=${() => navTo(item.id)}
              aria-current=${route === item.id ? 'page' : undefined}
              title=${sidebarCollapsed ? item.label : undefined}
            >
              <span className="nav-icon"><${Icon} icon=${item.icon} size=${20} /></span>
              <span className="nav-label">${item.label}</span>
            </button>
          `)}
        </nav>

        <div className="sidebar-foot">
          <button className="nav-item sidebar-collapse-btn" onClick=${() => setSidebarCollapsed(v => !v)} aria-label=${sidebarCollapsed ? 'Agrandir le menu' : 'Réduire le menu'}>
            <span className="nav-icon"><${Icon} icon=${sidebarCollapsed ? ChevronRight : ChevronLeft} size=${20} /></span>
            <span className="nav-label">${sidebarCollapsed ? 'Agrandir' : 'Réduire'}</span>
          </button>
          <div className="sidebar-user">
            <div className="avatar"><${Icon} icon=${UserCircle} size=${22} /></div>
            <div className="sidebar-user-meta">
              <span className="sidebar-user-name">Équipe</span>
              <span className="sidebar-user-role">${settings.restaurantName || 'Restaurant'}</span>
            </div>
          </div>
          <button className="nav-item auth-logout" onClick=${() => signOut(auth)}>
            <span className="nav-icon"><${Icon} icon=${LogOut} size=${18} /></span>
            <span className="nav-label">Déconnexion</span>
          </button>
          <p className="sidebar-copy">© ${settings.restaurantName || 'RestoPilot'}<br />Robart&amp;design 2026</p>
        </div>
      </aside>

      <!-- Mobile/Tablet drawer -->
      <div className=${'drawer-overlay ' + (sidebarOpen ? 'is-open' : '')} onClick=${() => setSidebarOpen(false)} aria-hidden=${!sidebarOpen}></div>
      <aside className=${'drawer ' + (sidebarOpen ? 'is-open' : '')} aria-label="Menu" aria-hidden=${!sidebarOpen}>
        <div className="drawer-head">
          <div className="brand">
            <div className="brand-mark"><${Icon} icon=${Store} size=${22} /></div>
            <div className="brand-name">
              <span className="brand-title">RestoPilot</span>
              <span className="brand-sub">${settings.restaurantName}</span>
            </div>
          </div>
          <button className="icon-btn" onClick=${() => setSidebarOpen(false)} aria-label="Fermer le menu">
            <${Icon} icon=${X} size=${22} />
          </button>
        </div>
        <nav className="drawer-nav">
          ${NAV_ITEMS.map(item => html`
            <button
              key=${item.id}
              className=${'nav-item ' + (route === item.id ? 'is-active' : '')}
              onClick=${() => navTo(item.id)}
            >
              <span className="nav-icon"><${Icon} icon=${item.icon} size=${20} /></span>
              <span className="nav-label">${item.label}</span>
              ${item.id === 'commandes' && newOrderCount > 0 ? html`<span className="nav-new-order-bell" aria-label=${newOrderCount + ' nouvelle(s) commande(s)'}><${Icon} icon=${Bell} size=${16} /></span>` : null}
              ${item.id === 'commandes' && activeOrderCount > 0
                ? html`<span className="nav-badge">${activeOrderCount}</span>`
                : null}
            </button>
          `)}
        </nav>
        <div className="drawer-foot">
          <div className="sidebar-user">
            <div className="avatar"><${Icon} icon=${UserCircle} size=${22} /></div>
            <div className="sidebar-user-meta">
              <span className="sidebar-user-name">Équipe</span>
              <span className="sidebar-user-role">${settings.restaurantName || 'Restaurant'}</span>
            </div>
          </div>
          <button className="nav-item auth-logout" onClick=${() => signOut(auth)}>
            <span className="nav-icon"><${Icon} icon=${LogOut} size=${18} /></span>
            <span className="nav-label">Déconnexion</span>
          </button>
          <p className="sidebar-copy">© ${settings.restaurantName || 'RestoPilot'}<br />Robart&amp;design 2026</p>
        </div>
      </aside>

      <!-- Main -->
      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn mobile-menu-btn" onClick=${() => setSidebarOpen(true)} aria-label="Ouvrir le menu">
              <${Icon} icon=${Menu} size=${22} />
            </button>
            <div className="topbar-title-wrap">
              <h1 className="topbar-title">${pageTitle}</h1>
              <p className="topbar-sub">
                <span className="live-dot"></span>
                <span>Synchro ${lastSync.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'})}</span>
              </p>
            </div>
          </div>
          <div className="topbar-right">
            <div className="notif-wrap">
              <button className="icon-btn notif-btn" onClick=${() => { setNotifOpen(v => !v); if (!notifOpen) markAllRead(); }} aria-label=${'Notifications' + (unreadCount ? ', ' + unreadCount + ' non lues' : '')} aria-expanded=${notifOpen}>
                <${Icon} icon=${Bell} size=${22} />
                ${unreadCount > 0 ? html`<span className="badge-dot"></span>` : null}
              </button>
              ${notifOpen ? html`
                <div className="notif-popover" role="dialog" aria-label="Notifications">
                  <div className="notif-popover-head">
                    <div>
                      <p className="notif-popover-title">Notifications</p>
                      <p className="notif-popover-sub">${notifications.length} alerte${notifications.length > 1 ? 's' : ''}</p>
                    </div>
                    <button className="icon-btn" onClick=${() => setNotifOpen(false)} aria-label="Fermer les notifications">
                      <${Icon} icon=${X} size={18} />
                    </button>
                  </div>
                  <div className="notif-popover-list">
                    ${notifications.length === 0
                      ? html`<div className="notif-empty">Aucune notification pour le moment.</div>`
                      : notifications.slice(0, 8).map(n => html`
                          <div className=${'notif-item ' + (n.read ? '' : 'is-unread')} key=${n.id}>
                            <div className=${'notif-icon type-' + (n.type || 'system')}><${Icon} icon=${n.type === 'order' ? ClipboardList : n.type === 'stock' ? Package : Bell} size=${16} /></div>
                            <div className="notif-body">
                              <p className="notif-title">${n.title}</p>
                              <p className="notif-desc">${n.desc}</p>
                            </div>
                            <span className="notif-time">${n.time || ''}</span>
                          </div>
                        `)}
                  </div>
                  <div className="notif-popover-foot">
                    <button className="btn btn-ghost btn-sm" onClick=${() => { setNotifOpen(false); navTo('notifications'); }}>
                      Voir toutes les notifications <${Icon} icon=${ChevronRight} size=${16} />
                    </button>
                  </div>
                </div>
              ` : null}
            </div>
          </div>
        </header>

        <main id="main-content" className="main-content" key=${route + '-' + refreshKey}>
          ${route === 'dashboard' && html`<${DashboardPage} orders=${orders} tables=${tables} settings=${settings} onRefresh=${() => refreshData('tableau de bord')} onNav=${navTo} />`}
          ${route === 'caisse' && html`<${CaissePage}
              onRefresh=${() => refreshData('caisse')}
              orders=${orders}
              cashEntries=${cashEntries}
              setCashEntries=${setCashEntries}
              showToast=${showToast}
            />`}
          ${route === 'comptoir' && html`<${ComptoirPage}
              onRefresh=${() => refreshData('comptoir')}
              showToast=${showToast}
              cart=${cart}
              addToCart=${addToCart}
              updateQty=${updateQty}
              clearCart=${clearCart}
              cartTotal=${cartTotal}
              cartCount=${cartCount}
              placeOrder=${placeOrder}
              tables=${tables}
              paymentConfirmation=${paymentConfirmation}
              cartOpenMobile=${cartOpenMobile}
              setCartOpenMobile=${setCartOpenMobile}
              catalogVersion=${catalogVersion}
            />`}
          ${route === 'commandes' && html`<${OrdersPage} orders=${orders} setOrders=${setOrders} setCashEntries=${setCashEntries} updateOrderStatus=${updateOrderStatus} onRefresh=${() => refreshData('commandes')} showToast=${showToast} />`}
          ${route === 'tables' && html`<${TablesPage} onRefresh=${() => refreshData('tables')} orders=${orders} tables=${tables} setTables=${setTables} showToast=${showToast} />`}
          ${route === 'menu' && html`<${MenuPage} onRefresh=${() => refreshData('menu')} showToast=${showToast} />`}
          ${route === 'clients' && html`<${ClientsPage} onRefresh=${() => refreshData('clients')} />`}
          ${route === 'stocks' && html`<${StocksPage} onRefresh=${() => refreshData('stocks')} showToast=${showToast} />`}
          ${route === 'rapports' && html`<${ReportsPage} orders=${orders} onRefresh=${() => refreshData('rapports')} />`}
          ${route === 'settings' && html`<${SettingsPage} preferences=${preferences} setPreferences=${setPreferences} settings=${settings} setSettings=${setSettings} showToast=${showToast} notifPermission=${notifPermission} requestNotifPermission=${requestNotifPermission} />`}
          ${route === 'notifications' && html`<${NotificationsPage} notifications=${notifications} onRefresh=${() => refreshData('notifications')} />`}
        </main>
      </div>

      <!-- Mobile bottom nav -->
      <nav className="bottom-nav" aria-label="Navigation mobile">
        ${MOBILE_NAV.map(id => {
          const item = NAV_ITEMS.find(n => n.id === id);
          const active = route === id;
          const badge = id === 'commandes' ? activeOrderCount : 0;
          return html`
            <button
              key=${id}
              className=${'bottom-nav-item ' + (active ? 'is-active' : '')}
              onClick=${() => navTo(id)}
              aria-current=${active ? 'page' : undefined}
              aria-label=${item.label}
            >
              <span className="bottom-nav-icon">
                <${Icon} icon=${item.icon} size=${22} stroke=${active ? 2 : 1.75} />
                ${badge > 0 ? html`<span className="bottom-nav-badge">${badge}</span>` : null}
              </span>
              <span className="bottom-nav-label">${item.label}</span>
            </button>
          `;
        })}
      </nav>

      <!-- Order alert (plein écran) -->
      ${orderAlert ? html`
        <div className="order-alert-overlay" role="dialog" aria-modal="true" aria-label="Nouvelle commande" onClick=${() => setOrderAlert(null)}>
          <div className="order-alert-card" onClick=${(e) => e.stopPropagation()}>
            <div className="order-alert-glow" aria-hidden="true"></div>
            <div className="order-alert-top">
              <span className="order-alert-badge">
                <span className="order-alert-badge-dot"></span>
                ${orderAlert.edited ? 'Commande modifiée' : 'Nouvelle commande'}
              </span>
              <button className="icon-btn order-alert-close" onClick=${() => setOrderAlert(null)} aria-label="Fermer l’alerte">
                <${Icon} icon=${X} size=${20} />
              </button>
            </div>
            <div className="order-alert-icon-wrap" aria-hidden="true">
              <span className="order-alert-pulse"></span>
              <span className="order-alert-pulse delay"></span>
              <div className="order-alert-icon">
                <${Icon} icon=${ClipboardList} size=${34} stroke=${1.8} />
              </div>
            </div>
            <p className="order-alert-kicker">${settings.restaurantName || 'RestoPilot'}</p>
            <h2 className="order-alert-title">${orderAlert.table}</h2>
            <p className="order-alert-detail">${orderAlert.detail}</p>
            <div className="order-alert-meta">
              <span className="order-alert-meta-pill"><${Icon} icon=${Clock} size=${15} /> ${orderAlert.time}</span>
              <span className="order-alert-meta-pill strong">${orderAlert.total}</span>
            </div>
            <div className="order-alert-actions">
              <button className="btn btn-primary order-alert-primary" onClick=${() => { setOrderAlert(null); navTo('commandes'); }}>
                <${Icon} icon=${ClipboardList} size=${18} />
                <span>Voir la commande</span>
              </button>
              <button className="btn btn-secondary" onClick=${() => setOrderAlert(null)}>Fermer</button>
            </div>
          </div>
        </div>
      ` : null}

      <!-- Toast -->
      <div className=${'toast-wrap' + (toast?.prominent ? ' is-prominent' : '')} aria-live="polite" aria-atomic="true">
        ${toast ? html`
          <div className=${'toast toast-' + toast.tone + (toast.title ? ' has-title' : '') + (toast.prominent ? ' is-prominent' : '')} key=${toast.id} role="status">
            <span className=${'toast-icon-wrap tone-' + toast.tone} aria-hidden="true">
              <span className="toast-icon-ring"></span>
              <${Icon} icon=${toast.icon || (toast.tone === 'success' ? CheckCircle2 : toast.tone === 'danger' ? AlertCircle : toast.tone === 'warning' ? AlertCircle : Bell)} size=${toast.prominent ? 28 : 18} />
            </span>
            <span className="toast-content">
              ${toast.title ? html`<span className="toast-title">${toast.title}</span>` : null}
              <span className="toast-msg">${toast.msg}</span>
            </span>
          </div>
        ` : null}
      </div>
    </div>
  `;
}

/* ----------------------------------------------------------
   Dashboard
   ---------------------------------------------------------- */
function DashboardPage({ orders, tables = TABLES, onRefresh, onNav, settings }) {
  const unpaidOrders = orders.filter(o => o.status !== 'paid' && o.status !== 'cancelled');
  const unpaidTotal = unpaidOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const todayKey = new Date().toDateString();
  const paidToday = orders.filter(o => o.status === 'paid' && new Date(o.paidAt || o.createdAt || Date.now()).toDateString() === todayKey);
  const salesToday = paidToday.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  const unpaidByTableMap = {};
  const knownTableNames = new Set((tables || []).map(t => String(t.name || '').trim().toLowerCase()));
  unpaidOrders.forEach(o => {
    const key = String(o.table || '').trim();
    if (!knownTableNames.has(key.toLowerCase())) return;
    if (!unpaidByTableMap[key]) unpaidByTableMap[key] = { table: key, total: 0, count: 0 };
    unpaidByTableMap[key].total += Number(o.total) || 0;
    unpaidByTableMap[key].count += 1;
  });
  const unpaidTables = Object.values(unpaidByTableMap).sort((a, b) => b.total - a.total);

  const stats = [
    { label: "Ventes du jour", value: formatEur(salesToday), note: paidToday.length + ' encaissée' + (paidToday.length > 1 ? 's' : ''), trend: 'neutral', icon: CircleDollarSign, tone: 'brand', to: 'caisse' },
    { label: 'Commandes', value: String(orders.length), note: orders.filter(o => o.status === 'new').length + ' nouvelles', trend: 'up', icon: ClipboardList, tone: 'accent', to: 'commandes' },
    { label: 'Paiements non encaissés', value: formatEur(unpaidTotal), note: unpaidOrders.length + ' commande' + (unpaidOrders.length > 1 ? 's' : ''), trend: unpaidOrders.length > 0 ? 'down' : 'neutral', icon: Wallet, tone: 'warn', to: 'commandes' },
    { label: 'Tables à encaisser', value: String(unpaidTables.length), note: 'paiement en attente', trend: unpaidTables.length > 0 ? 'down' : 'neutral', icon: Table2, tone: 'danger', to: 'tables' },
  ];

  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Vue d’ensemble"
          subtitle=${'Vue d’ensemble de ' + ((settings && settings.restaurantName) || 'votre restaurant') + '.'}
          action=${html`
            <button className="btn btn-primary" onClick=${() => onNav('comptoir')}>
              <${Icon} icon=${Plus} size=${18} />
              <span>Nouvelle vente</span>
            </button>
          `}
        />

        <div className="stats-grid">
          ${stats.map(s => html`
            <button type="button" className="stat-card stat-card-clickable" key=${s.label} onClick=${() => s.to && onNav(s.to)}>
              <div className="stat-top">
                <div className=${'stat-icon tone-' + s.tone}>
                  <${Icon} icon=${s.icon} size=${20} />
                </div>
                <span className=${'stat-trend ' + s.trend}>
                  <${Icon} icon=${s.trend === 'down' ? ArrowDownRight : ArrowUpRight} size=${14} />
                  ${s.note}
                </span>
              </div>
              <div className="stat-value">${s.value}</div>
              <div className="stat-label">${s.label}</div>
            </button>
          `)}
        </div>

        <div className="dashboard-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Tables avec paiement non perçu</h3>
                <p className="panel-sub">Tables ayant des commandes non encaissées</p>
              </div>
              <button className="btn btn-ghost btn-sm" onClick=${() => onNav('tables')}>
                Voir tables <${Icon} icon=${ChevronRight} size=${16} />
              </button>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Table</th>
                    <th>Commandes</th>
                    <th>Montant à encaisser</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  ${unpaidTables.map(t => html`
                    <tr key=${t.table}>
                      <td className="cell-main">${t.table}</td>
                      <td>${t.count} commande${t.count > 1 ? 's' : ''}</td>
                      <td className="cell-main">${formatEur(t.total)}</td>
                      <td><span className="pill pill-warn"><span className="status-dot"></span>Non encaissé</span></td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
            ${unpaidTables.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${CheckCircle2} title="Aucun paiement en attente" text="Toutes les tables sont à jour." /></div>` : null}
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Activité du service</h3>
                <p className="panel-sub">Aperçu rapide</p>
              </div>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-icon tone-warn"><${Icon} icon=${ChefHat} size=${18} /></span>
                <div className="activity-body">
                  <p className="activity-title">${orders.filter(isActiveOrder).length} commande(s) en cours</p>
                  <p className="activity-meta">Cuisine / nouvelles commandes</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon tone-danger"><${Icon} icon=${Wallet} size=${18} /></span>
                <div className="activity-body">
                  <p className="activity-title">${formatEur(unpaidTotal)} non encaissé</p>
                  <p className="activity-meta">${unpaidOrders.length} commande(s) en attente de paiement</p>
                </div>
                <button className="btn btn-ghost btn-sm" onClick=${() => onNav('commandes')}>Voir</button>
              </div>
              <div className="activity-item">
                <span className="activity-icon tone-brand"><${Icon} icon=${QrCode} size=${18} /></span>
                <div className="activity-body">
                  <p className="activity-title">Menu QR actif</p>
                  <p className="activity-meta">${tables.length} tables configurées</p>
                </div>
                <button className="btn btn-ghost btn-sm" onClick=${() => onNav('tables')}>Voir tables</button>
              </div>
            </div>
          </div>
        </div>

        <div className="panel" style=${{marginTop: '20px'}}>
          <div className="panel-head">
            <div>
              <h3 className="panel-title">Commandes avec paiement non encaissé</h3>
              <p className="panel-sub">À encaisser au comptoir</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick=${() => onNav('commandes')}>
              Voir tout <${Icon} icon=${ChevronRight} size=${16} />
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Client / Table</th>
                  <th className="hide-mobile">Articles</th>
                  <th>Total</th>
                  <th>Statut</th>
                  <th>Paiement</th>
                </tr>
              </thead>
              <tbody>
                ${unpaidOrders.slice(0, 8).map(o => {
                  const st = statusInfo(o.status);
                  return html`
                    <tr key=${o.id}>
                      <td>
                        <div className="cell-main">${o.id}</div>
                        <div className="cell-sub">${o.time}</div>
                      </td>
                      <td>
                        <div className="cell-main">${o.table}</div>
                        <div className="cell-sub">${o.customer?.name ? o.customer.name + ' · ' : ''}${o.channel}</div>
                      </td>
                      <td className="hide-mobile">${o.items} art.</td>
                      <td className="cell-main">${formatEur(o.total)}</td>
                      <td>
                        <span className=${'pill ' + st.pill}>
                          <span className="status-dot"></span>${st.label}
                        </span>
                      </td>
                      <td><span className="pill pill-warn"><span className="status-dot"></span>Non encaissé</span></td>
                    </tr>
                  `;
                })}
              </tbody>
            </table>
          </div>
          ${unpaidOrders.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${CheckCircle2} title="Tout est encaissé" text="Aucune commande en attente de paiement." /></div>` : null}
        </div>
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Caisse (activités + entrées/sorties)
   ---------------------------------------------------------- */
function CaissePage({ onRefresh, orders, cashEntries, setCashEntries, showToast }) {
  const [type, setType] = useState('in');
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Espèces');
  const [sessions, setSessions] = useState(() => loadCashSessions());
  const [openingAmount, setOpeningAmount] = useState('');
  const [counted, setCounted] = useState({ Espèces: '', Carte: '', Mobile: '', Virement: '' });
  useEffect(() => {
    const syncSessions = event => { if (event.key === CASH_SESSIONS_KEY) setSessions(loadCashSessions()); };
    window.addEventListener('storage', syncSessions);
    return () => window.removeEventListener('storage', syncSessions);
  }, []);
  const activeSession = sessions.find(session => session.status === 'open') || null;
  const methods = ['Espèces', 'Carte', 'Mobile', 'Virement'];
  const paidOrders = orders.filter(o => o.status === 'paid');
  const unpaidTotal = orders.filter(o => o.status !== 'paid' && o.status !== 'cancelled').reduce((s,o) => s + (Number(o.total)||0), 0);
  const activeEntries = activeSession ? cashEntries.filter(entry => entry.sessionId === activeSession.id) : [];
  const visibleEntries = (activeSession ? activeEntries : cashEntries).slice(0, 12);
  const outsideSessionCount = activeSession ? cashEntries.filter(entry => entry.sessionId !== activeSession.id).length : 0;
  const parseAmount = value => {
    const parsed = Number(String(value ?? '').trim().replace(',', '.'));
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  };
  const expectedByMethod = Object.fromEntries(methods.map(paymentMethod => {
    const methodEntries = activeEntries.filter(entry => (entry.method || 'Espèces') === paymentMethod);
    const incoming = methodEntries.filter(entry => entry.type === 'in').reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
    const outgoing = methodEntries.filter(entry => entry.type === 'out').reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
    return [paymentMethod, (paymentMethod === 'Espèces' ? Number(activeSession?.openingFloat) || 0 : 0) + incoming - outgoing];
  }));
  const expectedTotal = methods.reduce((sum, paymentMethod) => sum + expectedByMethod[paymentMethod], 0);
  const sessionIns = activeEntries.filter(entry => entry.type === 'in').reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
  const sessionOuts = activeEntries.filter(entry => entry.type === 'out').reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);

  const persistSessions = next => { setSessions(next); saveCashSessions(next); };
  const openSession = e => {
    e.preventDefault();
    const openingFloat = parseAmount(openingAmount);
    if (openingAmount.trim() && !Number.isFinite(Number(openingAmount.replace(',', '.')))) {
      showToast('Saisissez un montant de fond de caisse valide.', 'danger', { title: 'Ouverture de caisse' });
      return;
    }
    const now = new Date();
    const session = { id: 'S' + now.getTime(), status: 'open', openedAt: now.toISOString(), openingFloat };
    persistSessions([session, ...sessions].slice(0, 100));
    setOpeningAmount('');
    setCounted({ Espèces: '', Carte: '', Mobile: '', Virement: '' });
    showToast('Session de caisse ouverte.', 'success', { title: 'Caisse ouverte' });
  };

  const closeSession = e => {
    e.preventDefault();
    if (!activeSession) return;
    const invalidCount = methods.some(paymentMethod => counted[paymentMethod] === '' || !Number.isFinite(Number(String(counted[paymentMethod]).replace(',', '.'))) || Number(String(counted[paymentMethod]).replace(',', '.')) < 0);
    if (invalidCount) { showToast('Saisissez le montant compté pour chaque mode de paiement.', 'danger', { title: 'Clôture incomplète' }); return; }
    const closingCounts = Object.fromEntries(methods.map(paymentMethod => [paymentMethod, parseAmount(counted[paymentMethod])]));
    const variance = Object.fromEntries(methods.map(paymentMethod => [paymentMethod, closingCounts[paymentMethod] - expectedByMethod[paymentMethod]]));
    const closedAt = new Date().toISOString();
    const updated = { ...activeSession, status: 'closed', closedAt, expectedByMethod, closingCounts, variance };
    persistSessions(sessions.map(session => session.id === activeSession.id ? updated : session));
    showToast('Clôture enregistrée. Écart total : ' + formatEur(methods.reduce((sum, paymentMethod) => sum + variance[paymentMethod], 0)) + '.', 'success', { title: 'Caisse clôturée' });
  };

  const addEntry = (e) => {
    e.preventDefault();
    const amt = Number(String(amount).replace(',', '.'));
    if (!activeSession) { showToast('Ouvrez une session avant d’enregistrer une opération.', 'warning', { title: 'Caisse fermée' }); return; }
    if (!label.trim() || !(amt > 0)) { showToast('Montant ou libellé invalide.', 'danger', { title: 'Validation' }); return; }
    const entry = {
      id: 'K' + Date.now().toString().slice(-7),
      type,
      label: label.trim(),
      amount: amt,
      method,
      source: 'manuel',
      sessionId: activeSession.id,
      time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}),
      date: new Date().toISOString(),
    };
    const next = [entry, ...cashEntries].slice(0, 300);
    setCashEntries(next);
    saveCashEntries(next);
    setLabel(''); setAmount('');
    showToast(type === 'in' ? 'Entrée enregistrée' : 'Sortie enregistrée', 'success', { title: 'Caisse mise à jour' });
  };

  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Caisse"
          subtitle="Ouverture, suivi des paiements et clôture avec contrôle des écarts."
        />

        <section className="panel cash-session-panel">
          <div className="panel-head cash-session-head">
            <div>
              <h3 className="panel-title">${activeSession ? 'Session en cours' : 'Caisse fermée'}</h3>
              <p className="panel-sub">${activeSession ? 'Ouverte le ' + new Date(activeSession.openedAt).toLocaleString('fr-FR') : 'Ouvrez une session avant d’enregistrer les opérations de caisse.'}</p>
            </div>
            ${activeSession ? html`<span className="pill pill-success"><span className="status-dot"></span>Ouverte</span>` : html`<span className="pill pill-muted"><span className="status-dot"></span>Fermée</span>`}
          </div>
          ${activeSession ? html`
            <${React.Fragment}>
            ${outsideSessionCount ? html`<div className="cash-session-warning"><${Icon} icon=${Info} size=${16} /><span>${outsideSessionCount} opération(s) ancienne(s) ou hors session ne sont pas incluses dans ce comptage.</span></div>` : null}
            <div className="cash-session-summary">
              <div><span>Fond de caisse</span><strong>${formatEur(activeSession.openingFloat || 0)}</strong></div>
              <div><span>Entrées session</span><strong>${formatEur(sessionIns)}</strong></div>
              <div><span>Sorties session</span><strong>${formatEur(sessionOuts)}</strong></div>
              <div><span>Solde attendu</span><strong>${formatEur(expectedTotal)}</strong></div>
            </div>
            <div className="cash-method-summary">
              ${methods.map(paymentMethod => html`<div key=${paymentMethod}><span>${paymentMethod}</span><strong>${formatEur(expectedByMethod[paymentMethod])}</strong></div>`)}
            </div>
            <form className="cash-close-form" onSubmit=${closeSession}>
              <div className="cash-close-head">
                <div><h4>Clôturer la caisse</h4><p>Comptez chaque mode. Pour les espèces, incluez le fond de caisse.</p></div>
              </div>
              <div className="cash-count-grid">
                ${methods.map(paymentMethod => {
                  const actual = parseAmount(counted[paymentMethod]);
                  const variance = actual - expectedByMethod[paymentMethod];
                  return html`<label className="field" key=${paymentMethod}>
                    <span className="field-label">${paymentMethod} · attendu ${formatEur(expectedByMethod[paymentMethod])}</span>
                    <input className="input" type="text" inputMode="decimal" placeholder="Montant compté" value=${counted[paymentMethod]} onInput=${event => setCounted(prev => ({ ...prev, [paymentMethod]: event.target.value }))} />
                    ${counted[paymentMethod] !== '' ? html`<span className=${'cash-variance ' + (Math.abs(variance) < 0.005 ? 'is-even' : variance < 0 ? 'is-short' : 'is-over')}>Écart : ${variance > 0 ? '+' : ''}${formatEur(variance)}</span>` : null}
                  </label>`;
                })}
              </div>
              <div className="form-actions"><button className="btn btn-primary" type="submit"><${Icon} icon=${Check} size=${18} /><span>Valider la clôture</span></button></div>
            </form>
            <//>
          ` : html`
            <form className="cash-open-form" onSubmit=${openSession}>
              <label className="field" htmlFor="cash-opening-float"><span className="field-label">Fond de caisse initial en espèces</span><input className="input" id="cash-opening-float" type="text" inputMode="decimal" placeholder="0,00" value=${openingAmount} onInput=${event => setOpeningAmount(event.target.value)} /><span className="field-hint">Laissez à 0 si vous n’avez pas de fond de caisse.</span></label>
              <button className="btn btn-primary" type="submit"><${Icon} icon=${Wallet} size=${18} /><span>Ouvrir la caisse</span></button>
            </form>
          `}
        </section>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-success"><${Icon} icon=${ArrowUpRight} size=${20} /></div><span className="stat-trend up">Session</span></div>
            <div className="stat-value">${formatEur(sessionIns)}</div>
            <div className="stat-label">Entrées depuis l’ouverture</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-danger"><${Icon} icon=${ArrowDownRight} size=${20} /></div><span className="stat-trend down">Sorties</span></div>
            <div className="stat-value">${formatEur(sessionOuts)}</div>
            <div className="stat-label">Sorties depuis l’ouverture</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-brand"><${Icon} icon=${Wallet} size=${20} /></div><span className="stat-trend ${expectedTotal >= 0 ? 'up' : 'down'}">Attendu</span></div>
            <div className="stat-value">${formatEur(expectedTotal)}</div>
            <div className="stat-label">Solde attendu tous modes</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-warn"><${Icon} icon=${Clock} size=${20} /></div><span className="stat-trend neutral">En attente</span></div>
            <div className="stat-value">${formatEur(unpaidTotal)}</div>
            <div className="stat-label">Paiements non encaissés</div>
          </div>
        </div>

        <div className="caisse-admin-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Nouvelle opération</h3>
                <p className="panel-sub">${activeSession ? 'Enregistrer une entrée ou une sortie de cette session.' : 'Ouvrez d’abord une session de caisse.'}</p>
              </div>
            </div>
            <div className="panel-body">
              <form onSubmit=${addEntry}>
                <div className="field">
                  <label className="field-label">Type d’opération</label>
                  <div className="segmented">
                    <button type="button" className=${type === 'in' ? 'is-active' : ''} onClick=${() => setType('in')}><${Icon} icon=${ArrowUpRight} size=${16} /><span>Entrée</span></button>
                    <button type="button" className=${type === 'out' ? 'is-active' : ''} onClick=${() => setType('out')}><${Icon} icon=${ArrowDownRight} size=${16} /><span>Sortie</span></button>
                  </div>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="cash-label">Libellé</label>
                  <input className="input" id="cash-label" type="text" placeholder=${type === 'in' ? 'Ex. Encaissement complémentaire' : 'Ex. Achat fournitures'} value=${label} onInput=${(e) => setLabel(e.target.value)} disabled=${!activeSession} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="cash-amount">Montant (${getCurrencyMeta().symbol})</label>
                  <input className="input" id="cash-amount" type="text" inputMode="decimal" placeholder="0,00" value=${amount} onInput=${(e) => setAmount(e.target.value)} disabled=${!activeSession} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="cash-method">Mode</label>
                  <select className="input" id="cash-method" value=${method} onChange=${(e) => setMethod(e.target.value)} disabled=${!activeSession}>
                    <option>Espèces</option>
                    <option>Carte</option>
                    <option>Mobile</option>
                    <option>Virement</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary" type="submit" disabled=${!activeSession}><${Icon} icon=${Check} size=${18} /><span>Enregistrer l’opération</span></button>
                </div>
              </form>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head cash-activity-head">
              <div>
                <h3 className="panel-title">Activités de caisse</h3>
                <p className="panel-sub">Opérations récentes${activeSession ? ' de la session' : ''}</p>
              </div>
              <button className="btn btn-secondary btn-sm" type="button" onClick=${() => exportCashEntriesCsv(cashEntries)} disabled=${cashEntries.length === 0}><${Icon} icon=${Download} size=${16} /><span>Exporter CSV</span></button>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Heure</th>
                    <th>Libellé</th>
                    <th>Mode</th>
                    <th>Montant</th>
                  </tr>
                </thead>
                <tbody>
                  ${visibleEntries.map(e => html`
                    <tr key=${e.id}>
                      <td className="cell-sub">${e.time || ''}</td>
                      <td>
                        <div className="cell-main">${e.label || e.note || 'Opération de caisse'}</div>
                        <div className="cell-sub">${e.type === 'in' ? 'Entrée' : 'Sortie'}${e.source === 'comptoir' ? ' · Comptoir' : e.source === 'commandes' ? ' · Commande' : e.source === 'manuel' ? ' · Manuel' : e.source === 'remboursement' ? ' · Remboursement' : ''}${e.sessionId ? '' : ' · Hors session'}</div>
                      </td>
                      <td>${e.method || '—'}</td>
                      <td className=${'cell-main ' + (e.type === 'in' ? 'amount-in' : 'amount-out')}>${e.type === 'in' ? '+' : '-'} ${formatEur(Number(e.amount) || 0)}</td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
            ${visibleEntries.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${Wallet} title="Aucune activité" text="Les entrées et sorties de caisse apparaîtront ici." /></div>` : null}
          </div>
        </div>

        <section className="panel cash-session-history">
          <div className="panel-head"><div><h3 className="panel-title">Historique des sessions</h3><p className="panel-sub">Comptages et écarts des dernières clôtures.</p></div></div>
          <div className="table-wrap"><table className="data-table"><thead><tr><th>Ouverture</th><th>Clôture</th><th>Solde attendu</th><th>Montant compté</th><th>Écart</th></tr></thead><tbody>
            ${sessions.filter(session => session.status === 'closed').slice(0, 8).map(session => {
              const totalExpected = methods.reduce((sum, paymentMethod) => sum + (Number(session.expectedByMethod?.[paymentMethod]) || 0), 0);
              const totalCounted = methods.reduce((sum, paymentMethod) => sum + (Number(session.closingCounts?.[paymentMethod]) || 0), 0);
              const totalVariance = methods.reduce((sum, paymentMethod) => sum + (Number(session.variance?.[paymentMethod]) || 0), 0);
              return html`<tr key=${session.id}><td>${new Date(session.openedAt).toLocaleString('fr-FR')}</td><td>${session.closedAt ? new Date(session.closedAt).toLocaleString('fr-FR') : '—'}</td><td>${formatEur(totalExpected)}</td><td>${formatEur(totalCounted)}</td><td className=${'cell-main ' + (Math.abs(totalVariance) < 0.005 ? 'amount-in' : 'amount-out')}>${totalVariance > 0 ? '+' : ''}${formatEur(totalVariance)}</td></tr>`;
            })}
          </tbody></table></div>
          ${sessions.every(session => session.status !== 'closed') ? html`<div className="empty-inline-pad"><${EmptyState} icon=${Clock} title="Aucune clôture" text="Les sessions clôturées apparaîtront ici." /></div>` : null}
        </section>

        <div className="panel" style=${{marginTop:'20px'}}>
          <div className="panel-head">
            <div>
              <h3 className="panel-title">Commandes payées (encaissées)</h3>
              <p className="panel-sub">Référence des paiements reçus</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Commande</th><th>Table / Client</th><th>Canal</th><th>Total</th></tr></thead>
              <tbody>
                ${paidOrders.slice(0, 8).map(o => html`
                  <tr key=${o.id}>
                    <td className="cell-main">${o.id}</td>
                    <td>${o.table}${o.customer?.name ? ' · ' + o.customer.name : ''}</td>
                    <td>${o.channel || '—'}</td>
                    <td className="cell-main">${formatEur(o.total)}</td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
          ${paidOrders.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${CheckCircle2} title="Aucun encaissement" text="Les commandes payées apparaîtront ici." /></div>` : null}
        </div>
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Comptoir (prise de commande POS)
   ---------------------------------------------------------- */
function ComptoirPage({ onRefresh, cart, addToCart, updateQty, clearCart, cartTotal, cartCount, placeOrder, paymentConfirmation, cartOpenMobile, setCartOpenMobile, tables = TABLES, showToast = () => {}, catalogVersion = 0 }) {
  const dialog = useDialog();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [products, setProducts] = useState(() => loadProducts());
  const menuCategories = loadMenuCategories(products);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  useEffect(() => {
    if (!catalogVersion) return;
    setProducts(loadProducts());
  }, [catalogVersion]);
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== PRODUCTS_KEY) return;
      const next = loadProducts();
      PRODUCTS = next;
      setProducts(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  const filtered = useMemo(() => products.filter(p => {
    const okCat = cat === 'all' || p.cat === cat;
    const okQ = p.name.toLowerCase().includes(q.toLowerCase());
    return okCat && okQ;
  }), [cat, q, products]);

  const openEditProduct = (p, e) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingProduct(p);
    setEditName(p.name);
    setEditPrice(String(p.price));
    setEditStock(String(p.stock ?? 0));
  };

  const saveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const name = editName.trim();
    const price = Number(editPrice);
    const stock = Math.max(0, Math.floor(Number(editStock) || 0));
    if (!name || !Number.isFinite(price) || price < 0) { showToast('Vérifiez le nom et le prix du produit.', 'danger', { title: 'Validation' }); return; }
    setProducts(prev => {
      const next = prev.map(p => p.id === editingProduct.id ? { ...p, name, price, stock } : p);
      saveProducts(next);
      PRODUCTS = next;
      return next;
    });
    setEditingProduct(null);
    showToast('Produit mis à jour.', 'success', { title: 'Validation' });
  };

  const deleteProduct = async () => {
    if (!editingProduct) return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer le produit ?',
      message: 'Le produit « ' + editingProduct.name + ' » sera retiré du catalogue.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    const id = editingProduct.id;
    setProducts(prev => {
      const next = prev.filter(p => p.id !== id);
      saveProducts(next);
      PRODUCTS = next;
      return next;
    });
    setEditingProduct(null);
    showToast('Produit supprimé.', 'success', { title: 'Validation' });
  };

  return html`
    <div className="caisse-layout">
      <div className="caisse-products">
        <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
          <div className="page">
            <div className="caisse-products-head comptoir-head-row">
              <div>
                <h2 className="section-title">Comptoir</h2>
                <p className="section-subtitle">Prise de commande comptoir : vente client ou vente table.</p>
              </div>
            </div>

            <div className="caisse-toolbar">
              <div className="input-wrap caisse-search">
                <span className="input-icon"><${Icon} icon=${Search} size=${18} /></span>
                <input
                  className="input has-icon"
                  type="search"
                  placeholder="Rechercher un produit…"
                  value=${q}
                  onInput=${(e) => setQ(e.target.value)}
                  aria-label="Rechercher un produit"
                />
              </div>
            </div>

            <div className="category-chips" role="tablist" aria-label="Catégories">
              ${menuCategories.map(c => html`
                <button
                  key=${c.id}
                  role="tab"
                  aria-selected=${cat === c.id}
                  className=${'chip ' + (cat === c.id ? 'is-active' : '')}
                  onClick=${() => setCat(c.id)}
                >
                  <${Icon} icon=${c.icon} size=${16} />
                  <span>${c.label}</span>
                </button>
              `)}
            </div>

            <div className="products-grid">
              ${filtered.map(p => html`
                <div className="product-card product-card-editable" key=${p.id} role="button" tabIndex="0" onClick=${(e) => openEditProduct(p, e)} onKeyDown=${(e) => { if (e.key === 'Enter' || e.key === ' ') openEditProduct(p, e); }} aria-label=${'Modifier ' + p.name}>
                  <div className="product-visual" style=${{ background: p.color }}>
                    <span className="product-emoji" aria-hidden="true">${p.emoji}</span>
                  </div>
                  <div className="product-body">
                    <div className="product-top">
                      <span className="product-name">${p.name}</span>
                      <span className="product-price">${formatEur(p.price)}</span>
                    </div>
                    <div className="product-meta">
                      <span className="product-cat">${menuCategories.find(c => c.id === p.cat)?.label || ''}</span>
                      <span className=${'product-stock ' + (p.stock <= 10 ? 'is-low' : '')}>${p.stock > 0 ? p.stock + ' en stock' : 'Indisponible'}</span>
                    </div>
                  </div>
                  <button type="button" className="product-add" disabled=${Number(p.stock) <= 0} aria-label=${'Ajouter ' + p.name + ' au panier'} onClick=${(e) => { e.stopPropagation(); addToCart(p); }}>
                    <${Icon} icon=${Plus} size=${16} />
                  </button>
                </div>
              `)}
              ${filtered.length === 0 ? html`
                <div className="empty-inline">
                  <${EmptyState} icon=${Search} title="Aucun produit" text="Essayez une autre recherche ou catégorie." />
                </div>
              ` : null}
            </div>
          </div>
        <//>
      </div>

      <!-- Cart (desktop/tablet side panel) -->
      <aside className="cart-panel" aria-label="Panier">
        <${CartPanel}
          cart=${cart}
          updateQty=${updateQty}
          clearCart=${clearCart}
          cartTotal=${cartTotal}
          cartCount=${cartCount}
          placeOrder=${placeOrder}
          tables=${tables}
          paymentConfirmation=${paymentConfirmation}
        />
      </aside>

      <div className=${'modal ' + (editingProduct ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!editingProduct} aria-label="Modifier le produit">
        ${editingProduct ? html`
          <div className="modal-card product-edit-card">
            <div className="modal-head">
              <div>
                <h3 className="panel-title">Modifier le produit</h3>
                <p className="panel-sub">${menuCategories.find(c => c.id === editingProduct.cat)?.label || 'Produit'}</p>
              </div>
              <button className="icon-btn" onClick=${() => setEditingProduct(null)} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit=${saveProduct}>
                <div className="field">
                  <label className="field-label" htmlFor="prod-name">Nom</label>
                  <input className="input" id="prod-name" type="text" value=${editName} onInput=${(e)=>setEditName(e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="prod-price">Prix (${getCurrencyMeta().symbol})</label>
                  <input className="input" id="prod-price" type="number" min="0" step="0.01" value=${editPrice} onInput=${(e)=>setEditPrice(e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="prod-stock">Stock</label>
                  <input className="input" id="prod-stock" type="number" min="0" step="1" value=${editStock} onInput=${(e)=>setEditStock(e.target.value)} />
                </div>
                <div className="product-edit-actions">
                  <button type="button" className="btn btn-danger" onClick=${deleteProduct}><${Icon} icon=${Trash2} size=${16} /><span>Supprimer</span></button>
                  <div className="product-edit-actions-right">
                    <button type="button" className="btn btn-secondary" onClick=${() => setEditingProduct(null)}>Annuler</button>
                    <button type="submit" className="btn btn-primary"><${Icon} icon=${Check} size=${16} /><span>Enregistrer</span></button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        ` : null}
      </div>

      <!-- Mobile cart bar -->
      <div className="mobile-cart-bar">
        <button className="mobile-cart-bar-btn" onClick=${() => setCartOpenMobile(true)} aria-label="Ouvrir le panier">
          <span className="mobile-cart-bar-left">
            <span className="mobile-cart-count"><${Icon} icon=${ShoppingCart} size=${18} /> <span>${cartCount}</span></span>
            <span className="mobile-cart-label">Voir le panier</span>
          </span>
          <span className="mobile-cart-total">${formatEur(cartTotal)}</span>
        </button>
      </div>

      <!-- Mobile cart sheet -->
      <div className=${'sheet-overlay ' + (cartOpenMobile ? 'is-open' : '')} onClick=${() => setCartOpenMobile(false)}></div>
      <div className=${'cart-sheet ' + (cartOpenMobile ? 'is-open' : '')} aria-hidden=${!cartOpenMobile}>
        <div className="sheet-handle"></div>
        <div className="sheet-head">
          <h3 className="panel-title">Panier</h3>
          <button className="icon-btn" onClick=${() => setCartOpenMobile(false)} aria-label="Fermer le panier">
            <${Icon} icon=${X} size=${22} />
          </button>
        </div>
        <div className="sheet-body">
          <${CartPanel}
            cart=${cart}
            updateQty=${updateQty}
            clearCart=${clearCart}
            cartTotal=${cartTotal}
            cartCount=${cartCount}
            placeOrder=${placeOrder}
            tables=${tables}
            embedded=${true}
            paymentConfirmation=${paymentConfirmation}
          />
        </div>
      </div>
    </div>
  `;
}

function CartPanel({ cart, updateQty, clearCart, cartTotal, cartCount, placeOrder, embedded, tables = TABLES, paymentConfirmation }) {
  const [saleType, setSaleType] = useState('table'); // table | client
  const [table, setTable] = useState(() => {
    const firstTable = (tables || []).find(t => String(t.name || '').trim()) || null;
    return firstTable ? firstTable.name : 'À emporter';
  });
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [tableCustomerName, setTableCustomerName] = useState('');
  const [nameNeeded, setNameNeeded] = useState(false);
  const [knownCustomer, setKnownCustomer] = useState(null);
  const [redeemBonus, setRedeemBonus] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Espèces');
  const [encaisser, setEncaisser] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (table === 'À emporter') return;
    if ((tables || []).some(t => t.name === table)) return;
    const firstTable = (tables || []).find(t => String(t.name || '').trim());
    setTable(firstTable ? firstTable.name : 'À emporter');
  }, [tables, table]);

  const totalTTC = cartTotal;
  const vatRate = getVatRate();
  const totalHT = cartTotal / (1 + vatRate / 100);
  const tva = totalTTC - totalHT;
  const availablePoints = knownCustomer ? customerPointsBalance(knownCustomer.phone) : 0;
  const redeemablePoints = Math.min(availablePoints, Math.floor(totalTTC));
  const pointsToUse = encaisser && saleType === 'client' && redeemBonus ? redeemablePoints : 0;
  const bonusDiscount = moneyFromPoints(pointsToUse);
  const amountDue = Math.max(0, totalTTC - bonusDiscount);

  const lookupPhone = (value) => {
    const p = value;
    setPhone(p);
    const norm = normalizePhone(p);
    if (norm.length < 6) { setKnownCustomer(null); setNameNeeded(false); setRedeemBonus(false); return; }
    const found = findCustomerByPhone(norm) || getCustomerStats().find(customer => phonesMatch(customer.phone, norm));
    if (found) {
      setKnownCustomer(found);
      setName(found.name || '');
      setNameNeeded(false);
      setError('');
    } else {
      setKnownCustomer(null);
      setNameNeeded(true);
    }
    setRedeemBonus(false);
  };

  const submit = () => {
    setError('');
    if (cart.length === 0) return;
    let result;
    if (saleType === 'client') {
      const norm = normalizePhone(phone);
      if (norm.length < 6) { setError('Entrez le numéro du client.'); return; }
      const found = findCustomerByPhone(norm) || (knownCustomer && phonesMatch(knownCustomer.phone, norm) ? knownCustomer : null) || getCustomerStats().find(customer => phonesMatch(customer.phone, norm));
      if (!found && name.trim().length < 2) { setError('Nouveau numéro : entrez le nom du client.'); setNameNeeded(true); return; }
      result = placeOrder({
        saleType: 'client',
        phone: norm,
        name: (found && found.name) ? found.name : name.trim(),
        paymentMethod,
        paymentStatus: encaisser ? 'paid' : 'new',
        pointsRedeemed: pointsToUse
      });
    } else {
      result = placeOrder({
        saleType: 'table',
        table,
        customerName: tableCustomerName,
        paymentMethod,
        paymentStatus: encaisser ? 'paid' : 'new'
      });
    }
    if (result?.blocked) return;
    // reset customer fields after successful order
    setPhone(''); setName(''); setTableCustomerName(''); setKnownCustomer(null); setNameNeeded(false); setRedeemBonus(false);
  };

  if (paymentConfirmation) return html`
    <div className=${'cart cart-confirmation-only ' + (embedded ? 'cart-embedded' : '')}>
      <section className="cart-payment-success" role="status" aria-live="polite" aria-label="Encaissement validé">
        <div className="cart-payment-success-icon"><${Icon} icon=${Check} size=${28} stroke=${2.6} /></div>
        <h3 className="cart-payment-success-title">Encaissement validé</h3>
      </section>
    </div>
  `;

  return html`
    <div className=${'cart ' + (embedded ? 'cart-embedded' : '')}>
      ${!embedded ? html`
        <div className="cart-head">
          <div>
            <h3 className="panel-title">Commande comptoir</h3>
            <p className="panel-sub">${cartCount} article${cartCount > 1 ? 's' : ''}</p>
          </div>
          ${cart.length > 0 ? html`
            <button className="btn btn-ghost btn-sm" onClick=${clearCart} aria-label="Vider le panier">Vider</button>
          ` : null}
        </div>
      ` : null}

      <div className="cart-lines">
        ${cart.length === 0 ? html`
          <div className="cart-empty">
            <div className="empty-icon"><${Icon} icon=${ShoppingCart} size=${28} /></div>
            <p className="empty-title">Panier vide</p>
            <p className="empty-text">Ajoutez des produits depuis la carte.</p>
          </div>
        ` : cart.map(line => html`
          <div className="cart-line" key=${line.id}>
            <div className="cart-line-visual" aria-hidden="true"><span>${line.emoji}</span></div>
            <div className="cart-line-main">
              <div className="cart-line-top">
                <span className="cart-line-name">${line.name}</span>
                <span className="cart-line-price">${formatEur(line.price * line.qty)}</span>
              </div>
              <div className="cart-line-bottom">
                <span className="cart-line-unit">${formatEur(line.price)}</span>
                <div className="qty-control">
                  <button className="qty-btn" onClick=${() => updateQty(line.id, -1)} aria-label=${'Retirer ' + line.name}>
                    <${Icon} icon=${Minus} size=${14} />
                  </button>
                  <span className="qty-val" aria-label="Quantité">${line.qty}</span>
                  <button className="qty-btn" onClick=${() => updateQty(line.id, 1)} aria-label=${'Ajouter ' + line.name}>
                    <${Icon} icon=${Plus} size=${14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        `)}
      </div>

      <div className="cart-sale-type">
        <p className="cart-payments-label">Type de vente</p>
        <div className="segmented">
          <button className=${saleType === 'table' ? 'is-active' : ''} onClick=${() => { setSaleType('table'); setRedeemBonus(false); }}><${Icon} icon=${Table2} size=${16} /><span>Vente table</span></button>
          <button className=${saleType === 'client' ? 'is-active' : ''} onClick=${() => setSaleType('client')}><${Icon} icon=${UserCircle} size=${16} /><span>Vente client</span></button>
        </div>

        ${saleType === 'table' ? html`
          <div className="field" style=${{marginTop:'12px', marginBottom:0}}>
            <label className="field-label" htmlFor=${'sale-table-' + (embedded ? 'm' : 'd')}>Table</label>
            <select className="input" id=${'sale-table-' + (embedded ? 'm' : 'd')} value=${table} onChange=${(e) => setTable(e.target.value)}>
          ${tables.map(t => html`<option key=${t.id} value=${t.name}>${t.name}</option>`)}
              <option value="À emporter">À emporter</option>
            </select>
        ${table !== 'À emporter' ? html`<div className="field" style=${{marginTop:'10px', marginBottom:0}}><label className="field-label" htmlFor=${'sale-customer-' + (embedded ? 'm' : 'd')}>Nom du client (facultatif)</label><input className="input" id=${'sale-customer-' + (embedded ? 'm' : 'd')} type="text" placeholder="Nom du client" value=${tableCustomerName} onInput=${e => setTableCustomerName(e.target.value)} /></div>` : null}
          </div>
        ` : html`
          <div className="field" style=${{marginTop:'12px', marginBottom:'10px'}}>
            <label className="field-label" htmlFor=${'sale-phone-' + (embedded ? 'm' : 'd')}>Numéro du client</label>
            <input className="input" id=${'sale-phone-' + (embedded ? 'm' : 'd')} type="tel" placeholder="097 334 0843, +243… ou 973…" value=${phone} onInput=${(e) => lookupPhone(e.target.value)} onBlur=${(e) => lookupPhone(e.target.value)} autoComplete="tel" />
            ${knownCustomer ? html`
              <div className="client-found">
                <span className="client-found-label">Nom du client</span>
                <span className="client-found-name">${knownCustomer.name || 'Nom non renseigné'}</span>
                <span className="client-found-label">Solde fidélité : ${availablePoints} pt${availablePoints === 1 ? '' : 's'}</span>
              </div>
              ${encaisser && redeemablePoints > 0 ? html`
                <button type="button" className=${'btn btn-sm ' + (redeemBonus ? 'btn-primary' : 'btn-secondary')} style=${{marginTop:'10px', width:'100%'}} onClick=${() => setRedeemBonus(value => !value)} aria-pressed=${redeemBonus}>
                  <${Icon} icon=${Gift} size=${16} />
                  <span>${redeemBonus ? 'Retirer le bonus' : `Utiliser ${redeemablePoints} pt${redeemablePoints > 1 ? 's' : ''} · ${formatEur(moneyFromPoints(redeemablePoints))}`}</span>
                </button>
              ` : null}
            ` : null}
          </div>
          ${nameNeeded && !knownCustomer ? html`
            <div className="field" style=${{marginBottom:0}}>
              <label className="field-label" htmlFor=${'sale-name-' + (embedded ? 'm' : 'd')}>Nom du client (nouveau)</label>
              <input className="input" id=${'sale-name-' + (embedded ? 'm' : 'd')} type="text" placeholder="Entrez le nom du client" value=${name} onInput=${(e) => setName(e.target.value)} autoComplete="name" />
              <p className="field-hint">Nouveau numéro : le nom sera enregistré.</p>
            </div>
          ` : null}
        `}
        ${error ? html`<p className="form-error" style=${{marginTop:'10px'}}>${error}</p>` : null}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-row">
          <span>Sous-total HT</span>
          <span>${formatEur(totalHT)}</span>
        </div>
        <div className="cart-summary-row">
          <span>TVA (${vatRate}%)</span>
          <span>${formatEur(tva)}</span>
        </div>
        ${bonusDiscount > 0 ? html`<div className="cart-summary-row loyalty-redemption-row"><span>Bonus utilisé (${pointsToUse} pts)</span><span>−${formatEur(bonusDiscount)}</span></div>` : null}
        <div className="cart-summary-row total">
          <span>${bonusDiscount > 0 ? 'À payer' : 'Total TTC'}</span>
          <span>${formatEur(amountDue)}</span>
        </div>
      </div>

      <div className="cart-payments">
        <p className="cart-payments-label">Mode de paiement</p>
        <div className="payment-methods">
          ${[
            {id:'Espèces', icon: Banknote},
            {id:'Carte', icon: CreditCard},
            {id:'Mobile', icon: Smartphone},
          ].map(m => html`
            <button key=${m.id} className=${'pay-method ' + (paymentMethod === m.id ? 'is-active' : '')} onClick=${() => setPaymentMethod(m.id)}>
              <${Icon} icon=${m.icon} size=${18} />
              <span>${m.id}</span>
            </button>
          `)}
        </div>
        <label className="encaisser-toggle">
          <input type="checkbox" checked=${encaisser} onChange=${(e) => setEncaisser(e.target.checked)} />
          <span>Encaisser maintenant</span>
        </label>
      </div>

      <button className="btn btn-primary btn-pay" disabled=${cart.length === 0} onClick=${submit}>
        <${Icon} icon=${encaisser ? Wallet : Receipt} size=${18} />
        <span>${encaisser ? 'Encaisser' : 'Enregistrer'} ${cart.length > 0 ? formatEur(amountDue) : ''}</span>
      </button>
    </div>
  `;
}

/* ----------------------------------------------------------
   Orders
   ---------------------------------------------------------- */
function OrdersPage({ orders, setOrders, setCashEntries, updateOrderStatus, onRefresh, showToast = () => {} }) {
  const dialog = useDialog();
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Espèces');
  const [redeemBonus, setRedeemBonus] = useState(false);
  const [paymentConfirmationId, setPaymentConfirmationId] = useState('');
  const [paymentConfirmationHeight, setPaymentConfirmationHeight] = useState(0);
  const orderDetailCardRef = useRef(null);
  const [editMode, setEditMode] = useState(false);
  const [editNote, setEditNote] = useState('');
  const [editLines, setEditLines] = useState([]);

  const filtered = orders.filter(o => {
    const okF = filter === 'all' || (filter === 'prep' ? (o.status === 'prep' || o.status === 'ready') : o.status === filter);
    const hay = (o.id + ' ' + o.table + ' ' + (o.channel || '') + ' ' + ((o.customer && o.customer.name) || '')).toLowerCase();
    const okQ = hay.includes(q.toLowerCase());
    return okF && okQ;
  });

  const paymentGross = selected ? Math.max(0, Number(selected.subtotalBeforeBonus ?? selected.total) || 0) : 0;
  const paymentPointsAvailable = selected?.customer?.phone ? customerPointsBalance(selected.customer.phone, selected.id) : 0;
  const paymentPointsRedeemable = Math.min(paymentPointsAvailable, Math.floor(paymentGross));
  const paymentPointsUsed = redeemBonus ? paymentPointsRedeemable : 0;
  const paymentBonusUsed = moneyFromPoints(paymentPointsUsed);
  const paymentAmountDue = Math.max(0, paymentGross - paymentBonusUsed);

  const updateStatus = (id, status, method, paymentAdjustments = {}) => {
    const payMethod = method || paymentMethod || 'Espèces';
    if (updateOrderStatus && updateOrderStatus(id, status, payMethod, paymentAdjustments) === false) return;
    setSelected(prev => (prev && prev.id === id ? { ...prev, ...paymentAdjustments, status, ...(status === 'paid' ? { paymentMethod: payMethod } : {}) } : prev));
    if (status === 'paid') {
      setPaymentConfirmationHeight(orderDetailCardRef.current?.getBoundingClientRect().height || 0);
      setPaymentConfirmationId(id);
      window.setTimeout(() => {
        setPaymentConfirmationId(current => current === id ? '' : current);
        setSelected(current => current?.id === id ? null : current);
        setEditMode(false);
      }, 2700);
      return;
    }
    const labels = { prep: 'Commande mise en préparation.', ready: 'Commande prête.', paid: 'Le paiement a bien été encaissé.', cancelled: 'Commande annulée.' };
    showToast(labels[status] || 'Commande mise à jour.', status === 'cancelled' ? 'warning' : 'success', { title: 'Validation' });
  };

  const deleteOrder = async (id) => {
    const target = orders.find(o => o.id === id);
    if (target?.status === 'paid') { showToast('Une commande payée ne peut pas être supprimée.', 'warning', { title: 'Action impossible' }); return; }
    const confirmed = await dialog.confirm({
      title: 'Supprimer la commande ?',
      message: 'La commande ' + id + ' sera supprimée définitivement.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    // Une commande annulée a déjà rendu ses points et son stock : ne pas les retirer une seconde fois.
    if (target && target.status !== 'cancelled') {
      adjustCustomerPoints(target.customer?.phone, target.customer?.name, -pointsForOrder(target));
      if (target.lines?.length) applyInventoryDelta([], target.lines);
    }
    const remaining = orders.filter(o => o.id !== id);
    setOrders(remaining);
    saveOrders(remaining);
    deleteQrOrder(id);
    try {
      const bc = new BroadcastChannel('restopilot-orders');
      bc.postMessage({ type: 'qr-order-delete', id });
      bc.close();
    } catch (e) { reportAppError('Diffusion temps réel de la suppression de commande impossible.', e); }
    setSelected(prev => (prev && prev.id === id ? null : prev));
    showToast('Commande ' + id + ' supprimée.', 'success', { title: 'Validation' });
  };

  const cancelOrder = async (order) => {
    if (!order) return;
    if (order.status === 'cancelled') return;
    const confirmed = await dialog.confirm({
      title: 'Annuler la commande ?',
      message: 'La commande ' + order.id + ' sera marquée comme annulée.',
      confirmLabel: 'Annuler la commande',
      cancelLabel: 'Retour',
      tone: 'danger',
    });
    if (!confirmed) return;

    let reversePoints = order.status !== 'paid';
    let refundRedemption = false;

    if (order.status === 'paid') {
      const refund = await dialog.confirm({
        title: 'Enregistrer un remboursement ?',
        message: 'Cette commande est déjà encaissée. Enregistrer un remboursement en caisse et rendre les points utilisés ?',
        confirmLabel: 'Rembourser',
        cancelLabel: 'Non',
        tone: 'danger',
      });
      reversePoints = refund;
      refundRedemption = refund && pointsRedeemedForOrder(order) > 0;
      if (refund) {
        if (!getOpenCashSession()) {
          showToast('Ouvrez une session de caisse avant d’enregistrer un remboursement.', 'warning', { title: 'Caisse fermée' });
          return;
        }
        const existing = loadCashEntries();
        const hasRefund = existing.some(e => e.ref === order.id && e.type === 'out' && /remboursement/i.test(e.note || ''));
        if (!hasRefund) {
          const now = new Date();
          const refundEntry = {
            id: 'cash-' + Date.now() + '-' + Math.random().toString(36).slice(2,7),
            type: 'out',
            amount: Number(order.total) || 0,
            method: order.paymentMethod || 'Espèces',
            note: 'Remboursement commande ' + order.id,
            label: 'Remboursement commande ' + order.id,
            ref: order.id,
            orderId: order.id,
            source: 'remboursement',
            time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            date: now.toISOString(),
          };
          addCashEntry(refundEntry);
          if (setCashEntries) setCashEntries(loadCashEntries());
        }
      }
    }

    if (reversePoints) {
      adjustCustomerPoints(order.customer?.phone, order.customer?.name, -pointsForOrder(order));
      if (refundRedemption) adjustCustomerPoints(order.customer?.phone, order.customer?.name, pointsRedeemedForOrder(order));
    }

    const cancelledOrder = { ...order, status: 'cancelled', cancelledAt: new Date().toISOString(), updatedAt: new Date().toISOString(), ...(refundRedemption ? { pointsRedemptionRefunded: true } : {}) };
    const nextOrders = orders.map(o => o.id === order.id ? cancelledOrder : o);
    if (order.lines?.length) applyInventoryDelta([], order.lines);
    setOrders(nextOrders);
    saveOrders(nextOrders);

    const stored = loadQrOrders();
    const idx = stored.findIndex(o => o.id === order.id);
    if (idx >= 0) {
      stored[idx] = cancelledOrder;
      saveQrOrders(stored);
    } else {
      saveQrOrder(cancelledOrder);
    }

    try {
      const bc = new BroadcastChannel('restopilot-orders');
      bc.postMessage({ type: 'qr-order-cancel', id: order.id });
      bc.close();
    } catch (e) { reportAppError('Diffusion temps réel de l’annulation de commande impossible.', e); }

    setSelected(prev => (prev && prev.id === order.id ? cancelledOrder : prev));
    showToast('Commande ' + order.id + ' annulée.', 'warning', { title: 'Validation' });
  };

  const filters = [
    { id: 'all', label: 'Toutes' },
    { id: 'new', label: 'Nouvelles' },
    { id: 'prep', label: 'En cours' },
    { id: 'paid', label: 'Payées' },
    { id: 'cancelled', label: 'Annulées' },
  ];

  const openOrder = (o) => {
    setSelected(o);
    setPaymentMethod(o?.paymentMethod || 'Espèces');
    setRedeemBonus(false);
    setEditMode(false);
    setEditNote(o?.note || '');
    setEditLines(Array.isArray(o?.lines) ? o.lines.map(l => ({ ...l })) : []);
  };
  const closeOrder = () => { setSelected(null); setEditMode(false); }; 

  const startEditOrder = (order) => {
    if (!order || order.status === 'cancelled') return;
    setEditMode(true);
    setEditNote(order.note || '');
    setEditLines(Array.isArray(order.lines) && order.lines.length ? order.lines.map(l => ({ name: l.name || '', qty: Number(l.qty) || 1, price: Number(l.price) || 0 })) : [{ name: 'Article', qty: Math.max(1, Number(order.items) || 1), price: Number(order.total) || 0 }]);
  };

  const updateEditLine = (idx, patch) => {
    setEditLines(prev => prev.map((l,i) => i === idx ? { ...l, ...patch } : l));
  };
  const addEditLine = () => setEditLines(prev => [...prev, { name: '', qty: 1, price: 0 }]);
  const removeEditLine = async (idx) => {
    const line = editLines[idx];
    if (!line) return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer cet article ?',
      message: '« ' + (line.name || 'Article') + ' » sera retiré de la commande.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    setEditLines(prev => prev.filter((_,i) => i !== idx));
  };

  const saveOrderEdits = async () => {
    if (!selected) return;
    const cleaned = editLines
      .map(l => ({ name: String(l.name || '').trim(), qty: Math.max(1, Math.floor(Number(l.qty) || 0)), price: Math.max(0, Number(l.price) || 0) }))
      .filter(l => l.name);
    if (cleaned.length === 0) {
      await dialog.alert({ title: 'Commande incomplète', message: 'Ajoutez au moins un article à la commande.' });
      return;
    }
    const grossTotal = cleaned.reduce((s,l) => s + l.qty * l.price, 0);
    const previousRedemption = pointsRedeemedForOrder(selected);
    const pointsRedeemed = selected.status === 'paid' ? Math.min(previousRedemption, Math.floor(grossTotal)) : 0;
    const bonusUsed = moneyFromPoints(pointsRedeemed);
    const total = Math.max(0, grossTotal - bonusUsed);
    const items = cleaned.reduce((s,l) => s + l.qty, 0);
    const previousPoints = pointsForOrder(selected);
    const nextPoints = selected.customer?.phone && selected.saleType !== 'table' ? pointsForAmount(total) : 0;
    const updated = { ...selected, lines: cleaned, note: editNote.trim(), total, subtotalBeforeBonus: grossTotal, bonusUsed, pointsRedeemed, items, pointsEarned: nextPoints, updatedAt: new Date().toISOString() };
    applyInventoryDelta(cleaned, selected.lines || []);
    adjustCustomerPoints(selected.customer?.phone, selected.customer?.name, nextPoints - previousPoints + previousRedemption - pointsRedeemed);
    if (selected.status === 'paid') {
      const cash = loadCashEntries().map(entry => entry.orderId === selected.id ? { ...entry, amount: total } : entry);
      saveCashEntries(cash);
      setCashEntries(cash);
    }
    const nextOrders = orders.map(o => o.id === selected.id ? { ...o, ...updated } : o);
    setOrders(nextOrders);
    saveOrders(nextOrders);

    const stored = loadQrOrders();
    const idx = stored.findIndex(o => o.id === selected.id);
    if (idx >= 0) {
      stored[idx] = { ...stored[idx], ...updated };
      saveQrOrders(stored);
    } else {
      saveQrOrder(updated);
    }

    setSelected(updated);
    setEditMode(false);
    showToast('Commande mise à jour.', 'success', { title: 'Validation' });
  };

  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Commandes"
          subtitle="Cliquez sur une commande pour voir les détails ou la supprimer."
        />

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher une commande…" value=${q} onInput=${(e) => setQ(e.target.value)} aria-label="Rechercher une commande" />
            </div>
          </div>
        </div>

        <div className="category-chips" role="tablist" aria-label="Filtrer les commandes">
          ${filters.map(f => html`
            <button key=${f.id} role="tab" aria-selected=${filter === f.id} className=${'chip ' + (filter === f.id ? 'is-active' : '')} onClick=${() => setFilter(f.id)}>
              <span>${f.label}</span>
              ${f.id !== 'all' ? html`<span className="chip-count">${orders.filter(o => (f.id === 'prep' ? (o.status === 'prep' || o.status === 'ready') : o.status === f.id)).length}</span>` : null}
            </button>
          `)}
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="data-table orders-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Table / Canal</th>
                  <th className="hide-mobile">Détails</th>
                  <th>Total</th>
                  <th>Statut</th>
                  <th className="col-actions">Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(o => {
                  const st = statusInfo(o.status);
                  return html`
                    <tr key=${o.id} className="row-clickable" onClick=${() => openOrder(o)}>
                      <td>
                        <div className="cell-main">${o.id}</div>
                        <div className="cell-sub"><${Icon} icon=${Clock} size=${13} /> ${o.time}</div>
                      </td>
                      <td>
                        <div className="cell-main">${o.table}</div>
                        <div className="cell-sub">${o.channel}${o.customer?.name ? ' · ' + o.customer.name : ''}</div>
                      </td>
                      <td className="hide-mobile">
                        <div className="cell-main">${o.items} article${o.items > 1 ? 's' : ''}</div>
                        ${o.note ? html`<div className="cell-sub note">${o.note}</div>` : html`<div className="cell-sub">—</div>`}
                      </td>
                      <td className="cell-main">${formatEur(o.total)}</td>
                      <td>
                        <span className=${'pill ' + st.pill}>
                          <span className="status-dot"></span>${st.label}
                        </span>
                      </td>
                      <td className="col-actions">
                        <div className="row-actions">
                          ${(o.status === 'new' || o.status === 'prep' || o.status === 'ready') ? html`
                            <button className="btn btn-primary btn-sm" onClick=${(e) => { e.stopPropagation(); openOrder(o); }}>Encaisser le paiement</button>
                          ` : null}
                          ${o.status === 'paid' ? html`<span className="muted small">Terminée</span>` : null}
                          <button type="button" className="invoice-icon-btn" title="Télécharger la facture PDF" aria-label=${'Télécharger la facture de la commande ' + o.id} onClick=${(e) => { e.stopPropagation(); downloadReceiptPdf(o); }}><${Icon} icon=${Receipt} size=${17} /></button>
                        </div>
                      </td>
                    </tr>
                  `;
                })}
              </tbody>
            </table>
          </div>
          ${filtered.length === 0 ? html`<${EmptyState} icon=${ClipboardList} title="Aucune commande" text="Aucune commande ne correspond à ce filtre." />` : null}
        </div>

        <!-- Mobile card list (complements table on very small screens) -->
        <div className="orders-cards">
          ${filtered.map(o => {
            const st = statusInfo(o.status);
            return html`
              <div className="order-card order-card-clickable" key=${'card-' + o.id} role="button" tabIndex="0" onClick=${() => openOrder(o)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openOrder(o); } }}>
                <div className="order-card-top">
                  <div>
                    <div className="order-card-id">${o.id}</div>
                    <div className="order-card-meta">${o.table} · ${o.time}${o.customer?.name ? ' · ' + o.customer.name : ''}</div>
                  </div>
                  <span className=${'pill ' + st.pill}><span className="status-dot"></span>${st.label}</span>
                </div>
                <div className="order-card-body">
                  <span className="muted">${o.items} article${o.items > 1 ? 's' : ''} · ${o.channel}</span>
                  <span className="order-card-total">${formatEur(o.total)}</span>
                </div>
                ${o.note ? html`<div className="order-card-note"><${Icon} icon=${AlertCircle} size=${14} /> ${o.note}</div>` : null}
                <div className="order-card-actions">
                  ${(o.status === 'new' || o.status === 'prep' || o.status === 'ready') ? html`<button type="button" className="btn btn-primary btn-sm" onClick=${(e) => { e.stopPropagation(); openOrder(o); }}>Encaisser le paiement</button>` : null}
                  ${o.status === 'paid' ? html`<span className="muted small">Terminée</span>` : null}
                  <button type="button" className="invoice-icon-btn" title="Télécharger la facture PDF" aria-label=${'Télécharger la facture de la commande ' + o.id} onClick=${(e) => { e.stopPropagation(); downloadReceiptPdf(o); }}><${Icon} icon=${Receipt} size=${17} /></button>
                </div>
              </div>
            `;
          })}
        </div>
      </div>
    <//>

    <div className=${'modal-overlay ' + (selected ? 'is-open' : '')} onClick=${closeOrder} aria-hidden=${!selected}></div>
    <div className=${'modal ' + (selected ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!selected} aria-label="Détail commande">
      ${selected ? html`
        <div
          ref=${orderDetailCardRef}
          className=${'modal-card order-detail-card ' + (paymentConfirmationId === selected.id ? 'is-payment-confirmed' : '')}
          style=${paymentConfirmationId === selected.id && paymentConfirmationHeight ? { height: paymentConfirmationHeight + 'px' } : undefined}
        >
          ${paymentConfirmationId === selected.id ? html`
            <section className="order-payment-confirmation" role="status" aria-live="polite">
              <span className="order-payment-confirmation-icon"><${Icon} icon=${Check} size=${288} stroke=${4} /></span>
              <p className="order-payment-confirmation-kicker">Paiement validé</p>
              <h3>Le paiement a bien été encaissé.</h3>
            </section>
          ` : html`
          <div className="modal-head">
            <div>
              <h3 className="panel-title">Commande ${selected.id}</h3>
              <p className="panel-sub">${selected.table} · ${selected.channel} · ${selected.time}</p>
            </div>
            <button className="icon-btn" onClick=${closeOrder} aria-label="Fermer"><${Icon} icon=${X} size=${22} /></button>
          </div>
          <div className="modal-body">
            <div className="order-detail-meta">
              <span className=${'pill ' + statusInfo(selected.status).pill}><span className="status-dot"></span>${statusInfo(selected.status).label}</span>
              ${selected.customer?.name
                ? html`<span className="order-detail-customer"><${Icon} icon=${UserCircle} size=${16} /> ${selected.customer.name}${selected.customer.phone ? ' · ' + selected.customer.phone : ''}</span>`
                : html`<span className="order-detail-customer muted"><${Icon} icon=${UserCircle} size=${16} /> Client non renseigné</span>`}
            </div>

            ${!editMode ? html`
              <div className="order-detail-lines">
                ${(selected.lines && selected.lines.length > 0) ? selected.lines.map((l, i) => html`
                  <div className="order-detail-line" key=${i}>
                    <span className="order-detail-line-name">${l.qty} × ${l.name}</span>
                    <span className="order-detail-line-price">${formatEur((Number(l.price) || 0) * (Number(l.qty) || 1))}</span>
                  </div>
                `) : html`
                  <div className="order-detail-line">
                    <span className="order-detail-line-name">${selected.items} article${selected.items > 1 ? 's' : ''}</span>
                    <span className="order-detail-line-price">${formatEur(selected.total)}</span>
                  </div>
                  <p className="muted small" style=${{marginTop: '8px'}}>Détail ligne non disponible pour cette commande.</p>
                `}
              </div>
            ` : html`
              <div className="order-edit-block">
                <div className="order-edit-lines">
                  ${editLines.map((l, i) => html`
                    <div className="order-edit-line" key=${i}>
                      <input className="input" placeholder="Article" value=${l.name} onInput=${(e) => updateEditLine(i, { name: e.target.value })} />
                      <input className="input" type="number" min="1" step="1" value=${l.qty} onInput=${(e) => updateEditLine(i, { qty: e.target.value })} />
                      <input className="input" type="number" min="0" step="0.01" value=${l.price} onInput=${(e) => updateEditLine(i, { price: e.target.value })} />
                      <button className="icon-btn" type="button" onClick=${() => removeEditLine(i)} aria-label="Supprimer la ligne"><${Icon} icon=${Trash2} size=${16} /></button>
                    </div>
                  `)}
                </div>
                <button className="btn btn-secondary btn-sm" type="button" onClick=${addEditLine}><${Icon} icon=${Plus} size=${14} /><span>Ajouter une ligne</span></button>
                <div className="field" style=${{marginTop:'10px'}}>
                  <label className="field-label" htmlFor="edit-order-note">Note</label>
                  <input className="input" id="edit-order-note" value=${editNote} onInput=${(e) => setEditNote(e.target.value)} placeholder="Note commande" />
                </div>
              </div>
            `}

            ${!editMode && selected.note ? html`<div className="order-card-note" style=${{marginTop:'12px'}}><${Icon} icon=${AlertCircle} size=${14} /> ${selected.note}</div>` : null}

            <div className="order-detail-total">
              <span>Total</span>
              <strong>${formatEur(editMode ? editLines.reduce((s,l)=>s + (Math.max(1, Number(l.qty)||0) * (Number(l.price)||0)), 0) : selected.total)}</strong>
            </div>

            ${(selected.status === 'prep' || selected.status === 'ready' || selected.status === 'new') ? html`
              <div className="order-pay-box">
                <div className="order-pay-box-head">
                  <div>
                    <p className="field-label" style=${{marginBottom:'4px'}}>Mode de paiement</p>
                    <p className="order-pay-box-sub">Choisissez le mode avant d’encaisser.</p>
                  </div>
                  <span className="order-pay-selected">${paymentMethod}</span>
                </div>
                <div className="payment-methods order-payment-methods">
                  ${[
                    { id: 'Espèces', icon: Banknote },
                    { id: 'Carte', icon: CreditCard },
                    { id: 'Mobile', icon: Smartphone },
                    { id: 'Virement', icon: Landmark },
                  ].map(m => html`
                    <button type="button" key=${m.id} className=${'pay-method ' + (paymentMethod === m.id ? 'is-active' : '')} onClick=${() => setPaymentMethod(m.id)} aria-pressed=${paymentMethod === m.id}>
                      <${Icon} icon=${m.icon} size=${18} />
                      <span>${m.id}</span>
                    </button>
                  `)}
                </div>
                ${paymentPointsRedeemable > 0 ? html`
                  <button type="button" className=${'btn btn-sm ' + (redeemBonus ? 'btn-primary' : 'btn-secondary')} style=${{marginTop:'12px', width:'100%'}} onClick=${() => setRedeemBonus(value => !value)} aria-pressed=${redeemBonus}>
                    <${Icon} icon=${Gift} size=${16} />
                    <span>${redeemBonus ? 'Retirer le bonus' : `Utiliser ${paymentPointsRedeemable} pt${paymentPointsRedeemable > 1 ? 's' : ''} · ${formatEur(moneyFromPoints(paymentPointsRedeemable))}`}</span>
                  </button>
                ` : null}
                ${paymentBonusUsed > 0 ? html`<p className="field-hint" style=${{marginTop:'8px'}}>Bonus utilisé : ${paymentPointsUsed} pts · reste à payer ${formatEur(paymentAmountDue)}</p>` : null}
              </div>
            ` : null}

            <div className="order-detail-actions">
              ${selected.status === 'new' ? html`<button className="btn btn-secondary" onClick=${() => updateStatus(selected.id, 'prep')}><${Icon} icon=${ChefHat} size=${18} /><span>Mettre en préparation</span></button>` : null}
              ${selected.status === 'prep' ? html`<button className="btn btn-secondary" onClick=${() => updateStatus(selected.id, 'ready')}><${Icon} icon=${CheckCircle2} size=${18} /><span>Marquer prête</span></button>` : null}
              ${(selected.status === 'new' || selected.status === 'prep' || selected.status === 'ready') ? html`<button className="btn btn-primary" onClick=${() => { if (!paymentMethod) { showToast('Choisissez un mode de paiement.', 'warning', { title: 'Paiement' }); return; } updateStatus(selected.id, 'paid', paymentMethod, { subtotalBeforeBonus: paymentGross, total: paymentAmountDue, bonusUsed: paymentBonusUsed, pointsRedeemed: paymentPointsUsed, pointsEarned: selected.customer?.phone && selected.saleType !== 'table' ? pointsForAmount(paymentAmountDue) : 0 }); }}>Encaisser le paiement ${formatEur(paymentAmountDue)}</button>` : null}
              ${!editMode && selected.status !== 'cancelled' ? html`<button className="btn btn-secondary" onClick=${() => startEditOrder(selected)}><${Icon} icon=${Edit2} size=${18} /><span>Modifier</span></button>` : null}
              ${editMode ? html`<button className="btn btn-primary" onClick=${saveOrderEdits}><${Icon} icon=${Check} size=${18} /><span>Enregistrer</span></button>` : null}
              ${editMode ? html`<button className="btn btn-secondary" onClick=${() => { setEditMode(false); setEditNote(selected.note || ''); setEditLines(Array.isArray(selected.lines) ? selected.lines.map(l=>({...l})) : []); }}>Annuler modification</button>` : null}
              <button type="button" className="btn btn-secondary" onClick=${() => downloadReceiptPdf(selected, true)}>
                <${Icon} icon=${Receipt} size=${18} />
                <span>Imprimer la facture</span>
              </button>
              ${selected.status !== 'cancelled' ? html`<button className="btn btn-danger-outline" onClick=${() => cancelOrder(selected)}>
                <${Icon} icon=${XCircle} size=${18} />
                <span>${selected.status === 'paid' ? 'Annuler / rembourser' : 'Annuler commande'}</span>
              </button>` : null}
              ${selected.status !== 'paid' && selected.status !== 'cancelled' ? html`<button className="btn btn-danger-outline" onClick=${() => deleteOrder(selected.id)}>
                <${Icon} icon=${Trash2} size=${18} />
                <span>Supprimer</span>
              </button>` : null}
            </div>
          </div>
          `}
        </div>
      ` : null}
    </div>
  `;
}

/* ----------------------------------------------------------
   QR / Public menu helpers
   ---------------------------------------------------------- */
function getMenuParams() {
  const p = new URLSearchParams(window.location.search);
  return {
    menu: p.get('menu') === '1',
    table: p.get('table') || 'Table',
    tableToken: cleanTableToken(p.get('t') || p.get('tableToken') || ''),
  };
}

function menuUrlForTable(tableName, tableToken = '') {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('menu', '1');
  url.searchParams.set('restaurant', getRestaurantId());
  url.searchParams.set('table', tableName);
  if (tableToken) url.searchParams.set('t', tableToken);
  return url.toString();
}

function QrCodeImage({ value, size = 180, label = 'QR code' }) {
  const [src, setSrc] = useState('');
  const [err, setErr] = useState(false);

  useEffect(() => {
    let alive = true;
    setErr(false);
    QRCode.toDataURL(value, {
      width: size,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#18211e', light: '#ffffff' }
    })
      .then((url) => { if (alive) setSrc(url); })
      .catch(() => { if (alive) setErr(true); });
    return () => { alive = false; };
  }, [value, size]);

  if (err) {
    return html`<div className="qr-fallback" role="img" aria-label=${label}>QR indisponible</div>`;
  }
  if (!src) {
    return html`<div className="qr-fallback" aria-hidden="true">Génération…</div>`;
  }
  return html`<img className="qr-image" src=${src} width=${size} height=${size} alt=${label} />`;
}

function ClientMenuPage({ tableName, tableToken = '' }) {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQty, setDetailQty] = useState(1);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');

  const [customer, setCustomer] = useState(() => loadCustomer());
  const [menuProducts, setMenuProducts] = useState(() => loadProducts());
  const [remoteMenuCategories, setRemoteMenuCategories] = useState(null);
  const menuCategories = loadMenuCategories(menuProducts, remoteMenuCategories);
  const [askIdentity, setAskIdentity] = useState(true);
  const [identityStep, setIdentityStep] = useState('phone'); // phone -> name (only if new)
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [identityError, setIdentityError] = useState('');

  const activeOrderKey = tenantKey('active_qr_order_' + String(tableName || 'table').toLowerCase().replace(/\s+/g,'_'));
  const [activeOrderId, setActiveOrderId] = useState('');
  const [settings, setSettings] = useState(() => loadSettings());
  const [resolvedTableName, setResolvedTableName] = useState(tableName || 'Table');
  const [tableTokenStatus, setTableTokenStatus] = useState(tableToken ? 'checking' : 'legacy');

  useEffect(() => {
    const menuRef = doc(qrDb, 'restaurants', getRestaurantId(), 'public', 'menu');
    return onSnapshot(menuRef, snapshot => {
      if (!snapshot.exists()) return;
      const menu = snapshot.data();
      if (Array.isArray(menu.products)) setMenuProducts(menu.products);
      if (Array.isArray(menu.categories)) setRemoteMenuCategories(menu.categories);
      if (menu.settings && typeof menu.settings === 'object') setSettings(current => ({ ...current, ...menu.settings }));
    }, error => console.warn('[RestoPilot] Le menu publié est indisponible.', error));
  }, []);

  useEffect(() => {
    if (!tableToken) { setTableTokenStatus('legacy'); return undefined; }
    let alive = true;
    setTableTokenStatus('checking');
    getDoc(doc(qrDb, 'restaurants', getRestaurantId(), 'publicTables', tableToken))
      .then(snapshot => {
        if (!alive) return;
        if (snapshot.exists()) {
          const data = snapshot.data() || {};
          const name = String(data.name || '').trim();
          if (name) setResolvedTableName(name);
          setTableTokenStatus('valid');
        } else {
          setTableTokenStatus('invalid');
        }
      })
      .catch(() => { if (alive) setTableTokenStatus('unreachable'); });
    return () => { alive = false; };
  }, [tableToken]);

  // Each page load starts a clean menu session; the restaurant's recorded order is preserved.
  useEffect(() => {
    localStorage.removeItem(activeOrderKey);
  }, []);

  useEffect(() => {
    if (!activeOrderId) return;
    const onStorage = e => {
      if (e.key !== QR_ORDERS_KEY) return;
      const matchingOrder = loadQrOrders().find(o => o.id === activeOrderId);
      if (matchingOrder && matchingOrder.status !== 'paid' && matchingOrder.status !== 'cancelled') return;
      localStorage.removeItem(activeOrderKey); setActiveOrderId(''); setCart([]);
      if (matchingOrder?.status === 'paid') {
        setSent(true); setSentName(matchingOrder.customer?.name || '');
      } else {
        setSent(false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [activeOrderId]);

  useEffect(() => {
    const onStorage = e => {
      if (e.key === SETTINGS_KEY) setSettings(loadSettings());
      if (e.key === PRODUCTS_KEY) { const next = loadProducts(); PRODUCTS = next; setMenuProducts(next); }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const filtered = menuProducts.filter(p => Number(p.stock) > 0 && (cat === 'all' || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const cartTotal = cart.reduce((s, l) => s + l.qty * l.price, 0);
  const knownQrCustomer = findCustomerByPhone(phoneInput);
  const basePhone = (knownQrCustomer && knownQrCustomer.phone) || (customer && customer.phone) || phoneInput;
  const basePointsFromRecord = knownQrCustomer ? (Number(knownQrCustomer.points) || 0) : (customer ? (Number(findCustomerByPhone(customer.phone)?.points) || 0) : 0);
  const earnedFromOrdersForPhone = basePhone
    ? loadOrders().filter(o => phonesMatch(o?.customer?.phone, basePhone) && o.status !== 'cancelled')
        .reduce((s,o) => s + pointsForOrder(o), 0)
    : 0;
  const customerPoints = Math.max(basePointsFromRecord, earnedFromOrdersForPhone);
  const loyaltyRules = getLoyaltyRules();
  const socialLinks = socialLinksFromSettings(settings);
  const add = (p) => {
    const existingLine = cart.find(l => l.id === p.id);
    const reserved = activeOrderId ? (loadQrOrders().find(o => o.id === activeOrderId)?.lines || []).filter(l => l.name === p.name).reduce((sum, l) => sum + (Number(l.qty) || 0), 0) : 0;
    if ((existingLine?.qty || 0) >= Number(p.stock || 0) + reserved) return;
    setCart(prev => {
      const f = prev.find(l => l.id === p.id);
      if (f) return prev.map(l => l.id === p.id ? { ...l, qty: l.qty + 1 } : l);
      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1, emoji: p.emoji }];
    });
  };
  const addQuantity = (p, quantity) => {
    const reserved = activeOrderId ? (loadQrOrders().find(o => o.id === activeOrderId)?.lines || []).filter(l => l.name === p.name).reduce((sum, l) => sum + (Number(l.qty) || 0), 0) : 0;
    setCart(prev => {
      const line = prev.find(l => l.id === p.id);
      const available = Math.max(0, Number(p.stock || 0) + reserved - (line?.qty || 0));
      const qty = Math.min(Math.max(1, Number(quantity) || 1), available);
      if (!qty) return prev;
      if (line) return prev.map(l => l.id === p.id ? { ...l, qty: l.qty + qty } : l);
      return [...prev, { id: p.id, name: p.name, price: p.price, qty, emoji: p.emoji }];
    });
    setSelectedProduct(null);
  };
  const updateQty = (id, delta) => setCart(prev => prev.map(l => {
    if (l.id !== id) return l;
    const product = menuProducts.find(p => p.id === id) || PRODUCTS.find(p => p.id === id);
    const reserved = activeOrderId ? (loadQrOrders().find(o => o.id === activeOrderId)?.lines || []).filter(item => item.name === l.name).reduce((sum, item) => sum + (Number(item.qty) || 0), 0) : 0;
    const available = product ? Math.max(0, Number(product.stock || 0) + reserved) : Infinity;
    return { ...l, qty: Math.min(available, Math.max(0, l.qty + delta)) };
  }).filter(l => l.qty > 0));

  const submitPhoneStep = (e) => {
    e.preventDefault();
    const phone = phoneInput.trim();
    if (phone.length < 8) { setIdentityError('Veuillez entrer un numéro valide.'); return; }
    const existing = findCustomerByPhone(phone);
    if (existing && existing.name) {
      // Link by phone number only (one-time menu session); keep profile in base.
      const saved = upsertCustomer({ phone, name: existing.name, addPoints: 0, incrementVisit: false }) || existing;
      setCustomer({ ...saved, phone: normalizePhone(phone), name: saved.name || existing.name });
      setNameInput(saved.name || existing.name || '');
      setIdentityError('');
      setAskIdentity(false);
      setIdentityStep('phone');
      return;
    }
    setNameInput((existing && existing.name) || '');
    setIdentityError('');
    setIdentityStep('name');
  };

  const submitNameStep = (e) => {
    e.preventDefault();
    const name = nameInput.trim();
    const phone = phoneInput.trim();
    if (name.length < 2) { setIdentityError('Veuillez entrer votre nom.'); return; }
    const saved = upsertCustomer({ phone, name, addPoints: 0, incrementVisit: false }) || { name, phone: normalizePhone(phone) };
    setCustomer({ ...saved, phone: normalizePhone(phone), name: name.trim() });
    setIdentityError('');
    setAskIdentity(false);
    setIdentityStep('phone');
  };

  const submitOrder = async () => {
    if (cart.length === 0) return;
    if (!customer || !customer.name || !customer.phone) {
      setAskIdentity(true);
      return;
    }
    setSubmittingOrder(true);
    setOrderError('');
    if (tableToken && tableTokenStatus === 'invalid') {
      setOrderError('Ce QR code de table n’est plus reconnu. Scannez le QR code affiché sur votre table ou demandez de l’aide.');
      setSubmittingOrder(false);
      return;
    }
    const now = new Date();
    const isEdit = !!activeOrderId;
    const orderId = activeOrderId || `${createOrderNumber(now)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const previousOrder = isEdit ? loadQrOrders().find(o => o.id === activeOrderId) : null;
    const previousStatus = previousOrder?.status;
    const preservedStatus = previousStatus && previousStatus !== 'paid' && previousStatus !== 'cancelled' ? previousStatus : 'new';
    const orderTotal = cart.reduce((s, l) => s + l.qty * l.price, 0);
    // Les points sont crédités au moment de l’encaissement, après déduction éventuelle.
    const earned = 0;
    const previousPoints = previousOrder ? pointsForOrder(previousOrder) : 0;
    const previousLines = previousOrder?.lines || [];
    const order = {
      id: orderId,
      table: resolvedTableName || tableName || 'Table',
      items: cart.reduce((s, l) => s + l.qty, 0),
      total: orderTotal,
      status: preservedStatus,
      time: now.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}),
      channel: 'QR',
      note: isEdit ? 'Commande modifiée par le client' : '',
      vatRate: getVatRate(),
      lines: cart.map(l => ({ id: l.id, name: l.name, qty: l.qty, price: l.price })),
      createdAt: previousOrder?.createdAt || now.toISOString(),
      updatedAt: now.toISOString(),
      source: 'qr-menu',
      customer: { name: customer.name, phone: customer.phone },
      pointsEarned: earned
    };
    try {
      if (!qrAuth.currentUser) await signInAnonymously(qrAuth);
      const clientUid = qrAuth.currentUser?.uid || '';
      if (!clientUid) throw new Error('anonymous-auth-unavailable');
      // The inbox document always keeps status "new" and its original createdAt so
      // that the Firestore update rules accept client edits. tableToken proves the
      // customer scanned this table's QR code; clientUid binds edits to its author.
      const remoteOrder = {
        ...order,
        status: 'new',
        createdAt: order.createdAt,
        tableToken: tableToken || '',
        clientUid,
      };
      const remoteKey = tenantKey('qr_remote_' + orderId);
      const knownRemoteId = localStorage.getItem(remoteKey);
      const qrInbox = collection(qrDb, 'restaurants', getRestaurantId(), 'qrInbox');
      const remoteRef = knownRemoteId ? doc(qrDb, 'restaurants', getRestaurantId(), 'qrInbox', knownRemoteId) : doc(qrInbox);
      await setDoc(remoteRef, remoteOrder);
      localStorage.setItem(remoteKey, remoteRef.id);
    } catch (error) {
      console.warn('[RestoPilot] Envoi de la commande QR impossible.', error);
      const denied = error?.code === 'permission-denied';
      setOrderError(denied
        ? 'Commande refusée : ce QR code de table n’est plus valide ou la commande a été bloquée. Scannez le QR code affiché sur votre table.'
        : 'La commande n’a pas été transmise. Vérifiez la connexion et réessayez.');
      setSubmittingOrder(false);
      return;
    }
    // Stock is adjusted only on the admin device when it receives the order, so
    // the customer-facing menu never decrements the shared catalog itself.
    setMenuProducts(prev => applyInventoryDeltaToProducts(prev, order.lines, previousLines));
    saveQrOrder(order);
    try {
      const bc = new BroadcastChannel('restopilot-orders');
      bc.postMessage({ type: 'qr-order', order });
      bc.close();
    } catch (e) {
      // BroadcastChannel not available; storage polling on admin side will pick it up.
    }
    const updatedCustomer = isEdit
      ? (adjustCustomerPoints(customer.phone, customer.name, earned - previousPoints) || upsertCustomer({ phone: customer.phone, name: customer.name, addPoints: 0, incrementVisit: false }) || customer)
      : (upsertCustomer({ phone: customer.phone, name: customer.name, addPoints: earned, incrementVisit: false }) || customer);
    saveCustomer(updatedCustomer);
    setCustomer(updatedCustomer);

    setActiveOrderId(orderId);
    setSentName(customerName(updatedCustomer));
    setSent(true);
    setCart([]);
    setCartOpen(false);
    setSubmittingOrder(false);
  };

  return html`
    <div className=${'public-menu ' + (sent ? 'is-order-sent' : '')}>
      <header className="public-menu-header">
        <div className="public-menu-header-inner">
          <div className="public-menu-brand">
            <div className="public-menu-mark"><${Icon} icon=${Store} size=${22} /></div>
            <div>
              <p className="public-menu-name">${settings.restaurantName || 'Restaurant'}</p>
            </div>
          </div>
        </div>
      </header>

      <main className=${'public-menu-main ' + (sent ? 'is-order-sent' : '')}>
        ${!sent ? html`
        <${React.Fragment}>
        <div className="public-menu-hero">
          <h1 className="public-menu-title">Notre carte</h1>
          <p className="public-menu-sub">Choisissez vos plats et commandez depuis votre table.</p>
          ${tableToken && tableTokenStatus === 'invalid' ? html`
            <p className="public-menu-table-warning" role="alert">Ce QR code n’est plus reconnu pour cette table. Demandez un QR code à jour à votre serveur.</p>
          ` : null}
          ${customer ? html`
            <p className="public-menu-greeting">
              Bonjour <span className="public-menu-greeting-name">${customerName(customer)}</span>
            </p>
          ` : null}

        </div>

        <div className="public-menu-search">
          <div className="input-wrap">
            <span className="input-icon"><${Icon} icon=${Search} size=${18} /></span>
            <input className="input has-icon" type="search" placeholder="Rechercher un plat…" value=${q} onInput=${(e) => setQ(e.target.value)} aria-label="Rechercher un plat" />
          </div>
        </div>

        <div className="category-chips public-menu-cats" role="tablist" aria-label="Catégories">
          ${menuCategories.map(c => html`
            <button key=${c.id} role="tab" aria-selected=${cat === c.id} className=${'chip ' + (cat === c.id ? 'is-active' : '')} onClick=${() => setCat(c.id)}>
              <${Icon} icon=${c.icon} size=${16} />
              <span>${c.label}</span>
            </button>
          `)}
        </div>
        <//>
        ` : null}

        ${sent ? html`
          <div className="public-menu-success">
            <div className="public-menu-success-icon"><${Icon} icon=${Check} size=${288} stroke=${1.4} /></div>
            <p className="public-menu-success-eyebrow">Commande confirmée</p>
            <h2 className="public-menu-success-title">Merci <span className="public-menu-client-name">${sentName || 'cher client'}</span> !</h2>
            <p className="public-menu-success-text">Votre commande a bien été transmise au comptoir.</p>
            <p className="public-menu-success-note">À très vite, <span className="public-menu-client-name">${sentName || 'cher client'}</span>.</p>
            <p className="public-menu-points-summary">Vous avez <strong>${customerPoints} point${customerPoints > 1 ? 's' : ''} = ${formatMoney(moneyFromPoints(customerPoints), 'USD')}</strong></p>
            <p className="public-menu-points-rule">${loyaltyRules.points} point${loyaltyRules.points > 1 ? 's' : ''} tous les ${formatMoney(loyaltyRules.amount, 'USD')} dépensés</p>
            ${socialLinks.length ? html`
              <div className="public-menu-socials">
                <p className="public-menu-socials-title">Suivez-nous</p>
                <div className="public-menu-social-links">
                  ${socialLinks.map(link => html`
                    <a className="public-menu-social-link" key=${link.key} href=${link.url} target="_blank" rel="noopener noreferrer" aria-label=${link.label} title=${link.label}>
                      <${SocialBrandIcon} network=${link.key} size=${20} />
                    </a>
                  `)}
                </div>
              </div>
            ` : null}
            <div className="public-menu-success-actions">
              <button className="btn btn-primary" onClick=${() => {
                // reload saved order so client can modify it
                const existing = loadQrOrders().find(o => o.id === activeOrderId);
                if (existing && Array.isArray(existing.lines)) {
                  setCart(existing.lines.map(l => {
                    const product = menuProducts.find(p => p.name === l.name) || PRODUCTS.find(p => p.name === l.name);
                    return {
                      id: product?.id || l.name,
                      name: l.name, price: Number(l.price) || 0, qty: Number(l.qty) || 1,
                      emoji: product?.emoji || '🍽️'
                    };
                  }));
                }
                setSent(false);
                setCartOpen(true);
              }}>Modifier ma commande</button>
              <button className="btn btn-secondary" onClick=${() => { setSent(false); setCart([]); localStorage.removeItem(activeOrderKey); setActiveOrderId(''); }}>Nouvelle commande</button>
            </div>
          </div>
        ` : null}

        ${!sent ? html`
        <div className="public-menu-list">
          ${filtered.map(p => html`
            <article className="public-menu-item" key=${p.id}>
              <button type="button" className="public-menu-item-visual" style=${p.foodImage ? { backgroundImage: `url('assets/menu/${p.foodImage}')`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: p.color } : { background: p.color }} onClick=${() => { setSelectedProduct(p); setDetailQty(1); }} aria-label=${'Voir ' + p.name}>
                ${!p.foodImage ? html`<span className="public-menu-item-emoji" aria-hidden="true">${p.emoji}</span>` : null}
              </button>
              <div className="public-menu-item-body">
                <div className="public-menu-item-top">
                  <h2 className="public-menu-item-name">${p.name}</h2>
                  <span className="public-menu-item-price">${formatEur(p.price)}</span>
                </div>
                <p className="public-menu-item-desc">${menuCategories.find(c => c.id === p.cat)?.label || 'Plat'} · Préparé sur place</p>
                <div className="public-menu-item-bottom">
                  <button className="btn btn-primary btn-sm public-menu-add" onClick=${() => add(p)} disabled=${(cart.find(l => l.id === p.id)?.qty || 0) >= Number(p.stock || 0) + (activeOrderId ? (loadQrOrders().find(o => o.id === activeOrderId)?.lines || []).filter(l => l.name === p.name).reduce((sum, l) => sum + (Number(l.qty) || 0), 0) : 0)} aria-label=${'Ajouter ' + p.name}>
                    <${Icon} icon=${Plus} size=${16} />
                    <span>Ajouter</span>
                  </button>
                </div>
              </div>
            </article>
          `)}
        </div>
        ` : null}
      </main>

      <div className=${'product-detail-overlay ' + (selectedProduct ? 'is-open' : '')} onClick=${() => setSelectedProduct(null)} aria-hidden=${!selectedProduct}></div>
      ${selectedProduct ? html`<section className="product-detail-sheet" role="dialog" aria-modal="true" aria-label=${selectedProduct.name}>
        <button type="button" className="product-detail-close" onClick=${() => setSelectedProduct(null)} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button>
        <div className="product-detail-photo" style=${selectedProduct.foodImage ? { backgroundImage: `url('assets/menu/${selectedProduct.foodImage}')`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: selectedProduct.color } : { background: selectedProduct.color }}>
          ${!selectedProduct.foodImage ? html`<span>${selectedProduct.emoji}</span>` : null}
        </div>
        <div className="product-detail-content">
          <div className="product-detail-title-row"><h2>${selectedProduct.name}</h2><strong>${formatEur(selectedProduct.price)}</strong></div>
          <p>${menuCategories.find(c => c.id === selectedProduct.cat)?.label || 'Plat'} · Préparé sur place avec soin.</p>
          <div className="product-detail-controls">
            <div className="product-detail-quantity"><button type="button" onClick=${() => setDetailQty(qty => Math.max(1, qty - 1))} aria-label="Diminuer">−</button><span>${detailQty}</span><button type="button" onClick=${() => setDetailQty(qty => Math.min(Number(selectedProduct.stock) || 1, qty + 1))} aria-label="Augmenter">+</button></div>
            <button className="btn btn-primary" onClick=${() => addQuantity(selectedProduct, detailQty)} disabled=${Number(selectedProduct.stock) <= 0}>Ajouter · ${formatEur(selectedProduct.price * detailQty)}</button>
          </div>
        </div>
      </section>` : null}

      ${cartCount > 0 ? html`
      ${!sent ? html`<div className="public-menu-cart-bar">
          <div className="public-menu-cart-bar-inner ${cartOpen ? 'is-open' : ''}">
            <button className="public-menu-cart-summary" onClick=${() => setCartOpen(v => !v)} aria-label="Ouvrir le détail de la commande" aria-expanded=${cartOpen}>
              <span className="public-menu-cart-left">
                <span className="public-menu-cart-count"><${Icon} icon=${ShoppingCart} size=${18} /><span>${cartCount}</span></span>
                <span className="public-menu-cart-label">${activeOrderId ? 'Modifier la commande' : 'Voir la commande'}</span>
              </span>
              <span className="public-menu-cart-total">${formatEur(cartTotal)}</span>
            </button>
            ${cartOpen ? html`
              <button className="btn btn-primary public-menu-validate-btn" onClick=${submitOrder} disabled=${cart.length === 0 || submittingOrder}>
                <${Icon} icon=${CheckCircle2} size=${18} />
                <span>${submittingOrder ? 'Transmission…' : activeOrderId ? 'Mettre à jour la commande' : 'Valider la commande'}</span>
              </button>
            ` : null}
          </div>
        </div>
      ` : null}

      <div className=${'sheet-overlay ' + (cartOpen ? 'is-open' : '')} onClick=${() => setCartOpen(false)}></div>
      <div className=${'cart-sheet public-cart-sheet ' + (cartOpen ? 'is-open' : '')} aria-hidden=${!cartOpen}>
        <div className="sheet-handle"></div>
        <div className="sheet-head">
          <div>
            <h3 className="panel-title">${activeOrderId ? 'Modifier votre commande' : 'Votre commande'}</h3>
            <p className="panel-sub">${cartCount} article${cartCount > 1 ? 's' : ''}${activeOrderId ? ' · ' + activeOrderId : ''}</p>
          </div>
          <button className="icon-btn" onClick=${() => setCartOpen(false)} aria-label="Fermer">
            <${Icon} icon=${X} size=${22} />
          </button>
        </div>
        <div className="sheet-body public-cart-body">
          ${orderError ? html`<p className="form-error" role="alert">${orderError}</p>` : null}
          ${cart.length === 0 ? html`
            <div className="cart-empty">
              <div className="empty-icon"><${Icon} icon=${ShoppingCart} size=${28} /></div>
              <p className="empty-title">Votre commande est vide</p>
              <p className="empty-text">Ajoutez des plats depuis le menu.</p>
            </div>
          ` : html`
            <div className="cart-lines">
              ${cart.map(line => html`
                <div className="cart-line" key=${line.id}>
                  <div className="cart-line-visual" aria-hidden="true"><span>${line.emoji}</span></div>
                  <div className="cart-line-main">
                    <div className="cart-line-top">
                      <span className="cart-line-name">${line.name}</span>
                      <span className="cart-line-price">${formatEur(line.price * line.qty)}</span>
                    </div>
                    <div className="cart-line-bottom">
                      <span className="cart-line-unit">${formatEur(line.price)}</span>
                      <div className="qty-control">
                        <button className="qty-btn" onClick=${() => updateQty(line.id, -1)} aria-label=${'Retirer ' + line.name}><${Icon} icon=${Minus} size=${14} /></button>
                        <span className="qty-val">${line.qty}</span>
                        <button className="qty-btn" onClick=${() => updateQty(line.id, 1)} aria-label=${'Ajouter ' + line.name}><${Icon} icon=${Plus} size=${14} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              `)}
            </div>
            <div className="cart-summary">
              <div className="cart-summary-row total"><span>Total</span><span>${formatEur(cartTotal)}</span></div>
            </div>
            <div className="public-cart-points">
              <span>Points bonus</span>
              <span className="public-cart-points-value">${customerPoints} pts = Montant <strong>${formatEur(moneyFromPoints(customerPoints))}</strong></span>
            </div>
            <div className="public-cart-actions">
              <button className="btn btn-primary btn-pay" disabled=${cart.length === 0} onClick=${submitOrder}>
                <${Icon} icon=${CheckCircle2} size=${18} />
                <span>${activeOrderId ? 'Mettre à jour la commande' : 'Valider la commande'}</span>
              </button>
            </div>
          `}
        </div>
      </div>` : null}

      <div className=${'modal-overlay ' + (askIdentity ? 'is-open' : '')} aria-hidden=${!askIdentity}></div>
      <div className=${'modal ' + (askIdentity ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!askIdentity} aria-label="Identification client">
        ${askIdentity ? html`
          <div className="modal-card identity-card">
            <div className="modal-head">
              <div>
                <h3 className="panel-title">Bienvenue</h3>
                <p className="panel-sub">${identityStep === 'phone' ? 'Entrez votre numéro pour continuer.' : 'Nouveau numéro : entrez votre nom.'}</p>
              </div>
            </div>
            <div className="modal-body">
              <div className="loyalty-note">
                <${Icon} icon=${CheckCircle2} size=${18} />
                <span>Votre numéro permettra de <strong>compter vos points de fidélité</strong>.</span>
              </div>

              ${identityStep === 'phone' ? html`
                <form onSubmit=${submitPhoneStep}>
                  <div className="field">
                    <label className="field-label" htmlFor="cust-phone">Numéro de téléphone</label>
                    <input className="input" id="cust-phone" type="tel" placeholder="Saisissez votre numéro de téléphone" value=${phoneInput} onInput=${(e) => { setPhoneInput(e.target.value); setIdentityError(''); }} autoComplete="tel" />
                    ${knownQrCustomer ? html`
                      <p className="field-hint success-hint">Bienvenue ${knownQrCustomer.name || 'cher client'} !</p>
                    ` : null}
                  </div>
                  ${identityError ? html`<p className="form-error">${identityError}</p>` : null}
                  <div className="identity-actions">
                    <button type="submit" className="btn btn-primary">Continuer</button>
                  </div>
                </form>
              ` : html`
                <form onSubmit=${submitNameStep}>
                  <div className="field">
                    <label className="field-label">Numéro</label>
                    <input className="input" type="tel" value=${phoneInput} disabled />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="cust-name">Nom</label>
                    <input className="input" id="cust-name" type="text" placeholder="Ex. Aline" value=${nameInput} onInput=${(e) => setNameInput(e.target.value)} autoComplete="name" />
                    <p className="field-hint">Nouveau numéro : le nom sera enregistré.</p>
                  </div>
                  ${identityError ? html`<p className="form-error">${identityError}</p>` : null}
                  <div className="identity-actions identity-actions-split">
                    <button type="button" className="btn btn-secondary" onClick=${() => { setIdentityStep('phone'); setIdentityError(''); }}>Retour</button>
                    <button type="submit" className="btn btn-primary">Continuer vers le menu</button>
                  </div>
                </form>
              `}
            </div>
          </div>
        ` : null}
      </div>
    </div>
  `;
}

/* ----------------------------------------------------------
   Tables
   ---------------------------------------------------------- */
function TablesPage({ onRefresh, orders = [], tables = TABLES, setTables, showToast = () => {} }) {
  const dialog = useDialog();
  const safeOrders = Array.isArray(orders) ? orders : [];
  const [filter, setFilter] = useState('all');
  const [qrTable, setQrTable] = useState(null);
  const [adding, setAdding] = useState(false);
  const [tableName, setTableName] = useState('');
  const [tableSeats, setTableSeats] = useState('4');
  const [tableZone, setTableZone] = useState('');
  const [formError, setFormError] = useState('');
  const [editingSeatsId, setEditingSeatsId] = useState(null);
  const [editingSeatsValue, setEditingSeatsValue] = useState('');

  // Aggregate active orders by table (QR + room). "Active" = not paid/cancelled.
  const activeByTable = useMemo(() => {
    const map = {};
    safeOrders.forEach(o => {
      if (!o || !o.table) return;
      if (o.status === 'paid' || o.status === 'cancelled') return;
      const key = String(o.table).trim().toLowerCase();
      if (!map[key]) map[key] = { total: 0, count: 0 };
      map[key].total += Number(o.total) || 0;
      map[key].count += 1;
    });
    return map;
  }, [safeOrders]);

  const tableStats = (tableName) => activeByTable[String(tableName).trim().toLowerCase()] || { total: 0, count: 0 };

  const tableRows = tables.map(t => {
    const ordersForTable = safeOrders.filter(o => String(o.table || '').trim().toLowerCase() === t.name.trim().toLowerCase() && o.status !== 'paid' && o.status !== 'cancelled');
    const names = [...new Set(ordersForTable.map(o => o.customer?.name).filter(Boolean))];
    const status = ordersForTable.length ? 'occupied' : 'free';
    return { ...t, status, ordersForTable, customerNames: names };
  });
  const filtered = tableRows.filter(t => filter === 'all' || t.status === filter);
  const counts = {
    all: tables.length,
    free: tableRows.filter(t => t.status === 'free').length,
    occupied: tableRows.filter(t => t.status === 'occupied').length,
    activeOrders: Object.values(activeByTable).reduce((sum, row) => sum + row.count, 0),
  };

  const openAddTable = () => {
    setTableName(nextTableName(tables));
    setTableSeats('4');
    setTableZone('');
    setFormError('');
    setAdding(true);
  };

  const addTable = (e) => {
    e.preventDefault();
    const name = tableName.trim();
    const seats = Math.floor(Number(tableSeats));
    const zone = String(tableZone || '').trim();
    if (!name || !Number.isFinite(seats) || seats < 1) { setFormError('Indiquez un nom et au moins une place.'); return; }
    if (tables.some(t => String(t.name || '').trim().toLowerCase() === name.toLowerCase())) { setFormError('Ce nom de table existe déjà.'); return; }
    const next = [...tables, { id: 'T' + Date.now(), name, seats, zone, token: createTableToken() }];
    setTables(next); TABLES = next; saveTables(next);
    setTableName(''); setTableSeats('4'); setTableZone(''); setFormError(''); setAdding(false);
    showToast('Table ajoutée.', 'success', { title: 'Validation' });
  };
  const removeTable = async (table) => {
    if (table.ordersForTable.length) return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer la table ?',
      message: 'La table « ' + table.name + ' » et son QR code seront supprimés du plan de salle.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    const next = tables.filter(t => t.id !== table.id);
    setTables(next); TABLES = next; saveTables(next);
    showToast('Table supprimée.', 'success', { title: 'Validation' });
  };

  const startEditSeats = (table) => {
    setEditingSeatsId(table.id);
    setEditingSeatsValue(String(table.seats ?? 2));
  };
  const cancelEditSeats = () => {
    setEditingSeatsId(null);
    setEditingSeatsValue('');
  };
  const commitEditSeats = (table) => {
    const seats = Math.floor(Number(editingSeatsValue));
    if (!Number.isFinite(seats) || seats < 1) {
      showToast('Nombre de places invalide.', 'danger', { title: 'Validation' });
      return;
    }
    if (seats === Number(table.seats)) { cancelEditSeats(); return; }
    const next = tables.map(t => t.id === table.id ? { ...t, seats } : t);
    setTables(next); TABLES = next; saveTables(next);
    cancelEditSeats();
    showToast('Nombre de places mis à jour.', 'success', { title: 'Validation' });
  };

  const openQr = (e, table) => {
    e.stopPropagation();
    setQrTable(table);
  };

  const closeQr = () => setQrTable(null);
  const qrUrl = qrTable ? menuUrlForTable(qrTable.name, qrTable.token) : '';

  const copyLink = async () => {
    if (!qrUrl) return;
    try {
      await navigator.clipboard.writeText(qrUrl);
      showToast('Lien du menu copié.', 'success', { title: 'Validation' });
    } catch (err) {
      await dialog.alert({
        title: 'Lien du menu',
        message: 'La copie automatique a échoué. Sélectionnez et copiez le lien ci-dessous :',
        code: qrUrl,
      });
    }
  };

  const downloadQrSvg = async () => {
    if (!qrTable || !qrUrl) return;
    try {
      const svg = await QRCode.toString(qrUrl, { type: 'svg', errorCorrectionLevel: 'H', margin: 2, width: 512 });
      const blobUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
      const link = document.createElement('a');
      const safeName = String(qrTable.name || 'table').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
      link.href = blobUrl;
      link.download = `menu-qr-${safeName || 'table'}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
      await dialog.alert({ title: 'QR code', message: 'Impossible de générer le QR code SVG.' });
    }
  };

  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Plan de salle"
          subtitle="Les tables passent en occupé à la commande et se libèrent à l’encaissement."
          action=${html`<button className="btn btn-secondary" onClick=${openAddTable}><${Icon} icon=${Plus} size=${18} /><span>Ajouter une table</span></button>`}
        />

        <div className="table-stats">
          <div className="mini-stat"><span className="mini-stat-value">${counts.free}</span><span className="mini-stat-label">Libres</span></div>
          <div className="mini-stat"><span className="mini-stat-value">${counts.occupied}</span><span className="mini-stat-label">Occupées</span></div>
          <div className="mini-stat"><span className="mini-stat-value">${counts.activeOrders}</span><span className="mini-stat-label">Commandes actives</span></div>
          <div className="mini-stat"><span className="mini-stat-value">${counts.all}</span><span className="mini-stat-label">Total</span></div>
        </div>

        <div className="category-chips">
          ${[
            {id:'all', label:'Toutes'},
            {id:'free', label:'Libres'},
            {id:'occupied', label:'Occupées'},
          ].map(f => html`
            <button key=${f.id} className=${'chip ' + (filter === f.id ? 'is-active' : '')} onClick=${() => setFilter(f.id)}>${f.label}</button>
          `)}
        </div>

        <div className="tables-grid">
          ${filtered.map(t => {
            const st = tableStatusInfo(t.status);
            const url = menuUrlForTable(t.name, t.token);
            const s = tableStats(t.name);
            const hasOngoing = s.count > 0;
            return html`
              <div className=${'table-card tone-' + st.tone} key=${t.id}>
                <div className="table-card-main">
                  <div className="table-card-top">
                    <div className="table-card-title-wrap">
                      <span className="table-card-name">${t.name}</span>
                      ${t.zone ? html`<span className="table-zone-pill">${t.zone}</span>` : null}
                    </div>
                    <span className=${'table-status-dot dot-' + st.tone}></span>
                  </div>
                  <div className="table-card-mid">
                    <div className="table-card-icon"><${Icon} icon=${RestaurantTableIcon} size=${26} /></div>
                    <div className="table-card-meta-block">
                      ${editingSeatsId === t.id ? html`
                        <div className="table-seats-editor" onClick=${(e) => e.stopPropagation()}>
                          <button type="button" className="table-seats-step" aria-label="Diminuer les places" onClick=${() => setEditingSeatsValue(String(Math.max(1, (Math.floor(Number(editingSeatsValue)) || 1) - 1)))}><${Icon} icon=${Minus} size=${14} /></button>
                          <input className="input table-seats-input" type="number" min="1" step="1" value=${editingSeatsValue} onInput=${(e) => setEditingSeatsValue(e.target.value)} onKeyDown=${(e) => { if (e.key === 'Enter') { e.preventDefault(); commitEditSeats(t); } if (e.key === 'Escape') { e.preventDefault(); cancelEditSeats(); } }} aria-label=${'Nombre de places ' + t.name} />
                          <button type="button" className="table-seats-step" aria-label="Augmenter les places" onClick=${() => setEditingSeatsValue(String((Math.floor(Number(editingSeatsValue)) || 0) + 1))}><${Icon} icon=${Plus} size=${14} /></button>
                          <button type="button" className="btn btn-primary btn-sm table-seats-save" onClick=${() => commitEditSeats(t)}>OK</button>
                          <button type="button" className="btn btn-ghost btn-sm table-seats-cancel" onClick=${cancelEditSeats}>Annuler</button>
                        </div>
                      ` : html`
                        <button type="button" className="table-card-seats is-editable" onClick=${(e) => { e.stopPropagation(); startEditSeats(t); }} title="Modifier le nombre de places" aria-label=${'Modifier le nombre de places de ' + t.name}>
                          <${Icon} icon=${Users} size=${14} />
                          <span>${t.seats} places</span>
                          <${Icon} icon=${Edit2} size=${13} className="table-card-seats-edit" />
                        </button>
                      `}
                      <span className=${'table-card-status-label status-' + st.tone}>${st.label}</span>
                    </div>
                  </div>
                  <div className="table-card-bottom">
                    <div className="table-card-amount-wrap">
                      ${hasOngoing
                        ? html`<span className="table-card-amount">${formatEur(s.total)}</span>`
                        : html`<span className="table-card-amount muted">Aucune commande en cours</span>`}
                      ${s.count > 1 ? html`<span className="table-card-clients">${s.count} clients ont commandé</span>` : null}
                      ${s.count === 1 ? html`<span className="table-card-clients">1 commande en cours</span>` : null}
                      ${t.customerNames.length ? html`<span className="table-card-clients">${t.customerNames.join(', ')}</span>` : (hasOngoing ? html`<span className="table-card-clients">Client non renseigné</span>` : null)}
                    </div>
                  </div>
                </div>

                <div className="table-card-qr">
                  <div className="table-card-qr-thumb">
                    <${QrCodeImage} value=${url} size=${72} label=${'QR code ' + t.name} />
                  </div>
                  <div className="table-card-qr-actions">
                    <p className="table-card-qr-label">Menu QR</p>
                    <div className="table-card-qr-buttons">
                      <button className="btn btn-secondary btn-sm" onClick=${(e) => openQr(e, t)}>
                        <${Icon} icon=${QrCode} size=${16} />
                        <span>Voir QR code</span>
                      </button>
                      <a className="btn btn-ghost btn-sm" href=${url} target="_blank" rel="noopener noreferrer" onClick=${(e) => e.stopPropagation()}>
                        <span>Ouvrir</span>
                      </a>
                      ${!hasOngoing ? html`<button className="btn btn-ghost btn-sm" onClick=${() => removeTable(t)}>Supprimer</button>` : null}
                    </div>
                  </div>
                </div>
              </div>
            `;
          })}
        </div>
        <p className="help-note"><${Icon} icon=${HelpCircle} size=${16} /> Le statut est calculé à partir des commandes non encaissées. Le QR code ouvre le menu de la table.</p>
      </div>
    <//>

    <div className=${'modal-overlay ' + (qrTable ? 'is-open' : '')} onClick=${closeQr} aria-hidden=${!qrTable}></div>
    <div className=${'modal ' + (qrTable ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!qrTable} aria-label=${qrTable ? 'QR code ' + qrTable.name : 'QR code'}>
      ${qrTable ? html`
        <div className="modal-card">
          <div className="modal-head">
            <div>
              <h3 className="panel-title">QR code · ${qrTable.name}</h3>
              <p className="panel-sub">Scannez pour ouvrir le menu de cette table.</p>
            </div>
            <button className="icon-btn" onClick=${closeQr} aria-label="Fermer">
              <${Icon} icon=${X} size=${22} />
            </button>
          </div>
          <div className="modal-body qr-modal-body">
            <div className="qr-modal-code">
              <${QrCodeImage} value=${qrUrl} size=${240} label=${'QR code menu ' + qrTable.name} />
            </div>
            <p className="qr-modal-url">${qrUrl}</p>
            <div className="qr-modal-actions">
              <a className="btn btn-primary" href=${qrUrl} target="_blank" rel="noopener noreferrer">
                <${Icon} icon=${Eye} size=${18} />
                <span>Ouvrir le menu</span>
              </a>
              <button className="btn btn-secondary" onClick=${copyLink}>
                <${Icon} icon=${ClipboardList} size=${18} />
                <span>Copier le lien</span>
              </button>
              <button className="btn btn-secondary" onClick=${downloadQrSvg}>
                <${Icon} icon=${Download} size=${18} />
                <span>Télécharger SVG</span>
              </button>
            </div>
          </div>
        </div>
      ` : null}
    </div>

    <div className=${'modal-overlay ' + (adding ? 'is-open' : '')} onClick=${() => { setAdding(false); setFormError(''); }} aria-hidden=${!adding}></div>
    <div className=${'modal ' + (adding ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!adding} aria-label="Ajouter une table">
      ${adding ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">Nouvelle table</h3><p className="panel-sub">Ajoutez une table au plan de salle.</p></div><button className="icon-btn" onClick=${() => { setAdding(false); setFormError(''); }} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${addTable}>
        <div className="field"><label className="field-label" htmlFor="table-name">Nom de la table</label><input className="input" id="table-name" value=${tableName} onInput=${e => setTableName(e.target.value)} placeholder="Ex. Table 7" /><p className="field-hint">Le nom est proposé automatiquement selon la numérotation.</p></div>
        <div className="field"><label className="field-label" htmlFor="table-seats">Nombre de places</label><input className="input" id="table-seats" type="number" min="1" step="1" value=${tableSeats} onInput=${e => setTableSeats(e.target.value)} /></div>
        <div className="field"><label className="field-label" htmlFor="table-zone">Rubrique / zone (optionnel)</label><input className="input" id="table-zone" value=${tableZone} onInput=${e => setTableZone(e.target.value)} placeholder="Ex. Intérieur, Terrasse, Rooftop" /><p className="field-hint">Permet d’indiquer l’emplacement de la table.</p></div>
        ${formError ? html`<p className="form-error">${formError}</p>` : null}
        <div className="form-actions"><button className="btn btn-secondary" type="button" onClick=${() => { setAdding(false); setFormError(''); }}>Annuler</button><button className="btn btn-primary" type="submit">Ajouter la table</button></div></form></div></div>` : null}
    </div>
  `;
}

/* ----------------------------------------------------------
   Menu management
   ---------------------------------------------------------- */
function MenuPage({ onRefresh, showToast = () => {} }) {
  const dialog = useDialog();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [products, setProducts] = useState(() => loadProducts());
  const [menuCategories, setMenuCategories] = useState(() => loadMenuCategories());
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editCategory, setEditCategory] = useState('plats');
  const [productError, setProductError] = useState('');
  // Rechargement au montage et après un pull-to-refresh (la page est remontée via refreshKey).
  useEffect(() => { const next = loadProducts(); setProducts(next); setMenuCategories(loadMenuCategories(next)); }, []);
  const filtered = products.filter(p => (cat === 'all' || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setIsNewProduct(false);
    setEditName(p.name);
    setEditPrice(String(p.price));
    setEditStock(String(p.stock ?? 0));
    setEditCategory(p.cat || 'plats');
  };
  const openNewProduct = () => {
    setEditingProduct({ id: '', name: '', price: 0, stock: 0, cat: 'plats', color: '#f6efe8', emoji: '🍽️' });
    setIsNewProduct(true); setEditName(''); setEditPrice(''); setEditStock('0'); setEditCategory('plats'); setProductError('');
  };
  const saveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const name = editName.trim();
    const price = Number(editPrice);
    const stock = Math.max(0, Math.floor(Number(editStock) || 0));
    if (!name || !Number.isFinite(price) || price < 0) { setProductError('Vérifiez le nom et le prix.'); return; }
    setProducts(prev => {
      const product = { ...editingProduct, id: isNewProduct ? 'p' + Date.now() : editingProduct.id, name, price, stock, cat: editCategory };
      const next = isNewProduct ? [...prev, product] : prev.map(p => p.id === editingProduct.id ? product : p);
      saveProducts(next);
      PRODUCTS = next;
      return next;
    });
    setEditingProduct(null); setProductError('');
    showToast(isNewProduct ? 'Produit ajouté.' : 'Produit mis à jour.', 'success', { title: 'Validation' });
  };
  const deleteProduct = async () => {
    if (!editingProduct) return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer le produit ?',
      message: 'Le produit « ' + editingProduct.name + ' » sera retiré du menu.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    const id = editingProduct.id;
    setProducts(prev => {
      const next = prev.filter(p => p.id !== id);
      saveProducts(next);
      PRODUCTS = next;
      return next;
    });
    setEditingProduct(null); setProductError('');
    showToast('Produit supprimé.', 'success', { title: 'Validation' });
  };
  const addMenuCategory = e => {
    e.preventDefault();
    const label = newCategoryName.trim();
    if (!label) { setCategoryError('Saisissez un nom de catégorie.'); return; }
    if (menuCategories.some(item => item.label.toLocaleLowerCase('fr') === label.toLocaleLowerCase('fr'))) { setCategoryError('Cette catégorie existe déjà.'); return; }
    const category = { id: menuCategoryId(label), label, icon: Utensils };
    if (menuCategories.some(item => item.id === category.id)) { setCategoryError('Cette catégorie existe déjà.'); return; }
    const next = [...menuCategories, category];
    setMenuCategories(next); saveMenuCategories(next); setCat(category.id); setEditCategory(category.id);
    setNewCategoryName(''); setCategoryError(''); setAddingCategory(false);
    showToast('Catégorie ajoutée.', 'success', { title: 'Validation' });
  };
  const deleteMenuCategory = async category => {
    if (!category) return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer la catégorie ?',
      message: 'Le filtre « ' + category.label + ' » sera supprimé. Les produits concernés seront déplacés dans Plats.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    const nextProducts = products.map(product => product.cat === category.id ? { ...product, cat: 'plats' } : product);
    saveProducts(nextProducts); PRODUCTS = nextProducts; setProducts(nextProducts);
    const nextCategories = menuCategories.filter(item => item.id !== category.id);
    saveMenuCategories(nextCategories); setMenuCategories(nextCategories);
    if (cat === category.id) setCat('all');
    showToast('Catégorie supprimée.', 'success', { title: 'Validation' });
  };
  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Menu"
          subtitle="Gérez vos produits, catégories et disponibilités."
          action=${html`<button className="btn btn-primary" onClick=${openNewProduct}><${Icon} icon=${Plus} size=${18} /><span>Ajouter un produit</span></button>`}
        />

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher un produit…" value=${q} onInput=${(e) => setQ(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="category-chips">
          ${menuCategories.map(c => html`
            <span key=${c.id} className="category-chip-wrap"><button className=${'chip ' + (cat === c.id ? 'is-active' : '')} onClick=${() => setCat(c.id)}>
              <${Icon} icon=${c.icon} size=${16} /><span>${c.label}</span>
            </button>${!CATEGORIES.some(builtin => builtin.id === c.id) ? html`<button className="icon-btn category-delete-btn" type="button" onClick=${e => { e.stopPropagation(); deleteMenuCategory(c); }} aria-label=${'Supprimer le filtre ' + c.label}><${Icon} icon=${X} size=${14} /></button>` : null}</span>
          `)}
          <button className="btn btn-secondary btn-sm" type="button" onClick=${() => { setNewCategoryName(''); setCategoryError(''); setAddingCategory(true); }}><${Icon} icon=${Plus} size=${16} /><span>Ajouter une catégorie</span></button>
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th className="hide-mobile">Catégorie</th>
                  <th>Prix</th>
                  <th className="hide-mobile">Stock</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(p => html`
                  <tr key=${p.id} className="row-clickable" onClick=${() => openEditProduct(p)} onKeyDown=${(e)=>{ if(e.key==='Enter') openEditProduct(p); }} tabIndex="0">
                    <td>
                      <div className="product-cell">
                        <span className="product-cell-emoji" style=${{ background: p.color }}>${p.emoji}</span>
                        <div>
                          <button className="cell-main product-edit-link" onClick=${() => openEditProduct(p)}>${p.name}</button>
                      <div className="cell-sub show-mobile-only">${menuCategories.find(c=>c.id===p.cat)?.label || ''}</div>
                        </div>
                      </div>
                    </td>
                    <td className="hide-mobile">${menuCategories.find(c => c.id === p.cat)?.label || ''}</td>
                    <td className="cell-main">${formatEur(p.price)}</td>
                    <td className="hide-mobile">${p.stock}</td>
                    <td>
                      ${p.stock > 10
                        ? html`<span className="pill pill-success"><span className="status-dot"></span>Disponible</span>`
                        : html`<span className="pill pill-warn"><span className="status-dot"></span>Stock bas</span>`}
                    </td>
                    <td><button className="btn btn-secondary btn-sm" onClick=${() => openEditProduct(p)}>Modifier</button></td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className=${'modal-overlay ' + (editingProduct ? 'is-open' : '')} onClick=${() => setEditingProduct(null)} aria-hidden=${!editingProduct}></div>
      <div className=${'modal ' + (editingProduct ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!editingProduct} aria-label=${isNewProduct ? 'Ajouter un produit' : 'Modifier un produit'}>
        ${editingProduct ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">${isNewProduct ? 'Ajouter un produit' : 'Modifier le produit'}</h3><p className="panel-sub">Ces informations seront utilisées à la caisse et sur le menu QR.</p></div><button className="icon-btn" onClick=${() => setEditingProduct(null)} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${saveProduct}><div className="field"><label className="field-label" htmlFor="menu-prod-name">Nom</label><input className="input" id="menu-prod-name" value=${editName} onInput=${e => setEditName(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="menu-prod-cat">Catégorie</label><select className="input" id="menu-prod-cat" value=${editCategory} onChange=${e => setEditCategory(e.target.value)}>${menuCategories.filter(c => c.id !== 'all').map(c => html`<option key=${c.id} value=${c.id}>${c.label}</option>`)}</select></div><div className="field"><label className="field-label" htmlFor="menu-prod-price">Prix (${getCurrencyMeta().symbol})</label><input className="input" id="menu-prod-price" type="number" min="0" step="0.01" value=${editPrice} onInput=${e => setEditPrice(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="menu-prod-stock">Quantité disponible</label><input className="input" id="menu-prod-stock" type="number" min="0" step="1" value=${editStock} onInput=${e => setEditStock(e.target.value)} /></div>${productError ? html`<p className="form-error">${productError}</p>` : null}<div className="form-actions">${!isNewProduct ? html`<button className="btn btn-danger" type="button" onClick=${deleteProduct}>Supprimer</button>` : null}<button className="btn btn-secondary" type="button" onClick=${() => setEditingProduct(null)}>Annuler</button><button className="btn btn-primary" type="submit">Enregistrer</button></div></form></div></div>` : null}
      </div>
      <div className=${'modal-overlay ' + (addingCategory ? 'is-open' : '')} onClick=${() => setAddingCategory(false)} aria-hidden=${!addingCategory}></div>
      <div className=${'modal ' + (addingCategory ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!addingCategory} aria-label="Ajouter une catégorie au menu">
        ${addingCategory ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">Nouvelle catégorie</h3><p className="panel-sub">Elle sera disponible dans le menu admin et le menu client.</p></div><button className="icon-btn" type="button" onClick=${() => setAddingCategory(false)} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${addMenuCategory}><div className="field"><label className="field-label" htmlFor="menu-category-name">Nom de la catégorie</label><input className="input" id="menu-category-name" value=${newCategoryName} onInput=${e => setNewCategoryName(e.target.value)} placeholder="Ex. Softs" /></div>${categoryError ? html`<p className="form-error">${categoryError}</p>` : null}<div className="form-actions"><button className="btn btn-secondary" type="button" onClick=${() => setAddingCategory(false)}>Annuler</button><button className="btn btn-primary" type="submit">Ajouter</button></div></form></div></div>` : null}
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Clients (fidélité)
   ---------------------------------------------------------- */
function ClientsPage({ onRefresh }) {
  const [q, setQ] = useState('');
  syncCustomersFromStorage();
  const rows = getCustomerStats().filter(c => {
    const hay = `${c.name || ''} ${c.phone || ''}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  });
  const totalSpent = rows.reduce((s,c)=>s+(Number(c.spent)||0),0);
  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader} title="Clients" subtitle="Coordonnées, points de fidélité et total dépensé." />
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-top"><div className="stat-icon tone-brand"><${Icon} icon=${Users} size=${20} /></div></div><div className="stat-value">${rows.length}</div><div className="stat-label">Clients</div></div>
          <div className="stat-card"><div className="stat-top"><div className="stat-icon tone-success"><${Icon} icon=${Wallet} size=${20} /></div></div><div className="stat-value">${formatEur(totalSpent)}</div><div className="stat-label">Total dépensé</div></div>
        </div>
        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher un client (nom ou numéro)..." value=${q} onInput=${(e)=>setQ(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Client</th><th>Téléphone</th><th>Points</th><th>Valeur points</th><th>Total dépensé</th><th>Commandes</th></tr></thead>
              <tbody>
                ${rows.map(c => html`
                  <tr key=${c.phone}>
                    <td className="cell-main">${c.name || '—'}</td>
                    <td>${c.phone || '—'}</td>
                    <td><span className="pill pill-brand">${c.points} pt${c.points > 1 ? 's' : ''}</span></td>
                    <td>${formatEur(moneyFromPoints(c.points))}</td>
                    <td className="cell-main">${formatEur(c.spent)}</td>
                    <td>${c.orderCount}</td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
          ${rows.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${Users} title="Aucun client" text="Les clients apparaîtront après une vente ou une commande QR." /></div>` : null}
        </div>
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Stocks
   ---------------------------------------------------------- */
function StocksPage({ onRefresh, showToast = () => {} }) {
  const dialog = useDialog();
  const [q, setQ] = useState('');
  const [items, setItems] = useState(() => loadStock());
  const [categories, setCategories] = useState(() => loadStockCategories());
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Frais');
  const [qty, setQty] = useState('0');
  const [unit, setUnit] = useState('kg');
  const [min, setMin] = useState('0');
  const [error, setError] = useState('');
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const filtered = items.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) && (categoryFilter === 'all' || s.cat.toLocaleLowerCase('fr') === categoryFilter.toLocaleLowerCase('fr')));
  const criticalCount = items.filter(s => Number(s.qty) < Number(s.min)).length;
  const openNew = () => { setEditing({}); setIsNew(true); setName(''); setCategory('Frais'); setQty('0'); setUnit('kg'); setMin('0'); setError(''); };
  const openEdit = s => { setEditing(s); setIsNew(false); setName(s.name); setCategory(s.cat); setQty(String(s.qty)); setUnit(s.unit); setMin(String(s.min)); setError(''); };
  const addCategory = e => {
    e.preventDefault();
    const cleanName = newCategoryName.trim();
    if (!cleanName) { setCategoryError('Saisissez un nom de catégorie.'); return; }
    if (categories.some(value => value.toLocaleLowerCase('fr') === cleanName.toLocaleLowerCase('fr'))) { setCategoryError('Cette catégorie existe déjà.'); return; }
    const next = uniqueCategoryNames([...categories, cleanName]);
    setCategories(next); saveStockCategories(next); setCategoryFilter(cleanName);
    setCategory(cleanName); setNewCategoryName(''); setCategoryError(''); setAddingCategory(false);
    showToast('Catégorie ajoutée.', 'success', { title: 'Validation' });
  };
  const deleteCategory = async value => {
    if (!value || value.toLocaleLowerCase('fr') === 'frais') return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer la catégorie ?',
      message: 'Le filtre « ' + value + ' » sera supprimé. Les articles concernés seront déplacés dans Frais.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    const nextItems = items.map(item => item.cat.toLocaleLowerCase('fr') === value.toLocaleLowerCase('fr') ? { ...item, cat: 'Frais' } : item);
    const nextCategories = categories.filter(item => item.toLocaleLowerCase('fr') !== value.toLocaleLowerCase('fr'));
    setItems(nextItems); saveStock(nextItems); setCategories(nextCategories); saveStockCategories(nextCategories);
    if (categoryFilter.toLocaleLowerCase('fr') === value.toLocaleLowerCase('fr')) setCategoryFilter('all');
    if (category.toLocaleLowerCase('fr') === value.toLocaleLowerCase('fr')) setCategory('Frais');
    showToast('Catégorie supprimée.', 'success', { title: 'Validation' });
  };
  const saveItem = e => {
    e.preventDefault();
    const cleanName = name.trim(), cleanCategory = category.trim(), amount = Number(qty), threshold = Number(min);
    if (!cleanName || !cleanCategory || !Number.isFinite(amount) || amount < 0 || !Number.isFinite(threshold) || threshold < 0 || !unit.trim()) { setError('Vérifiez le nom, la catégorie, les quantités et l’unité.'); return; }
    const item = { id: isNew ? 's' + Date.now() : editing.id, name: cleanName, cat: cleanCategory, qty: amount, unit: unit.trim(), min: threshold, status: amount < threshold ? (amount <= threshold / 2 ? 'critical' : 'low') : 'ok' };
    const next = isNew ? [...items, item] : items.map(s => s.id === editing.id ? item : s);
    const nextCategories = uniqueCategoryNames([...categories, cleanCategory]);
    setCategories(nextCategories); saveStockCategories(nextCategories);
    setItems(next); saveStock(next); setEditing(null); setError('');
    showToast(isNew ? 'Article de stock ajouté.' : 'Stock mis à jour.', 'success', { title: 'Validation' });
  };
  const deleteItem = async () => {
    if (!editing) return;
    const confirmed = await dialog.confirm({
      title: 'Supprimer l’article de stock ?',
      message: 'L’article « ' + editing.name + ' » sera supprimé du stock.',
      confirmLabel: 'Supprimer',
      tone: 'danger',
    });
    if (!confirmed) return;
    const next = items.filter(s => s.id !== editing.id);
    setItems(next); saveStock(next); setEditing(null);
    showToast('Article de stock supprimé.', 'success', { title: 'Validation' });
  };
  const stockPill = (s) => {
    if (Number(s.qty) < Number(s.min) && Number(s.qty) <= Number(s.min) / 2) return html`<span className="pill pill-danger"><span className="status-dot"></span>Critique</span>`;
    if (Number(s.qty) < Number(s.min)) return html`<span className="pill pill-warn"><span className="status-dot"></span>Bas</span>`;
    return html`<span className="pill pill-success"><span className="status-dot"></span>OK</span>`;
  };
  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Stocks"
          subtitle="Suivez les niveaux de stock et les alertes."
          action=${html`<button className="btn btn-primary" onClick=${openNew}><${Icon} icon=${Plus} size=${18} /><span>Ajouter un article</span></button>`}
        />

        <div className="stock-alerts">
            ${criticalCount > 0 ? html`<div className="alert-banner danger">
            <${Icon} icon=${AlertCircle} size=${20} />
            <div className="alert-banner-text">
              <strong>${criticalCount} article${criticalCount > 1 ? 's' : ''} sous le seuil minimum</strong>
              <span>${items.filter(s => Number(s.qty) < Number(s.min)).map(s => s.name).join(', ')} — réapprovisionnement recommandé.</span>
            </div>
            </div>` : null}
        </div>

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher un ingrédient…" value=${q} onInput=${(e) => setQ(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="category-chips" aria-label="Filtrer le stock par catégorie">
          <button className=${'chip ' + (categoryFilter === 'all' ? 'is-active' : '')} onClick=${() => setCategoryFilter('all')}>Toutes</button>
          ${categories.map(value => html`<span key=${value} className="category-chip-wrap"><button className=${'chip ' + (categoryFilter.toLocaleLowerCase('fr') === value.toLocaleLowerCase('fr') ? 'is-active' : '')} onClick=${() => setCategoryFilter(value)}>${value}</button>${value.toLocaleLowerCase('fr') !== 'frais' ? html`<button className="icon-btn category-delete-btn" type="button" onClick=${e => { e.stopPropagation(); deleteCategory(value); }} aria-label=${'Supprimer le filtre ' + value}><${Icon} icon=${X} size=${14} /></button>` : null}</span>`)}
          <button className="btn btn-secondary btn-sm" onClick=${() => { setAddingCategory(true); setNewCategoryName(''); setCategoryError(''); }}><${Icon} icon=${Plus} size=${16} /><span>Ajouter une catégorie</span></button>
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Article</th>
                  <th className="hide-mobile">Catégorie</th>
                  <th>Quantité</th>
                  <th className="hide-mobile">Seuil min.</th>
                  <th>Statut</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(s => html`
                  <tr key=${s.id} className="row-clickable" tabIndex="0" aria-label=${'Modifier l’article de stock ' + s.name} onClick=${() => openEdit(s)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEdit(s); } }}>
                    <td className="cell-main">${s.name}</td>
                    <td className="hide-mobile">${s.cat}</td>
                    <td>
                      <div className="cell-main">${s.qty} ${s.unit}</div>
                      <div className="cell-sub show-mobile-only">Seuil ${s.min} ${s.unit}</div>
                    </td>
                    <td className="hide-mobile muted">${s.min} ${s.unit}</td>
                    <td>${stockPill(s)}</td><td><button className="btn btn-secondary btn-sm" onClick=${e => { e.stopPropagation(); openEdit(s); }}>Modifier</button></td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className=${'modal-overlay ' + (editing ? 'is-open' : '')} onClick=${() => setEditing(null)} aria-hidden=${!editing}></div>
      <div className=${'modal ' + (editing ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!editing} aria-label=${isNew ? 'Ajouter un article de stock' : 'Modifier un article de stock'}>
        ${editing ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">${isNew ? 'Ajouter un article' : 'Modifier le stock'}</h3><p className="panel-sub">Le statut est calculé à partir du seuil minimum.</p></div><button className="icon-btn" onClick=${() => setEditing(null)} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${saveItem}><div className="field"><label className="field-label" htmlFor="stock-name">Nom de l’article</label><input className="input" id="stock-name" value=${name} onInput=${e => setName(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="stock-cat">Catégorie</label><select className="input" id="stock-cat" value=${category} onChange=${e => setCategory(e.target.value)}>${categories.map(value => html`<option key=${value} value=${value}>${value}</option>`)}</select></div><div className="field"><label className="field-label" htmlFor="stock-qty">Quantité actuelle</label><input className="input" id="stock-qty" type="number" min="0" step="0.1" value=${qty} onInput=${e => setQty(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="stock-unit">Unité</label><input className="input" id="stock-unit" value=${unit} onInput=${e => setUnit(e.target.value)} placeholder="kg, L, pcs" /></div><div className="field"><label className="field-label" htmlFor="stock-min">Seuil minimum</label><input className="input" id="stock-min" type="number" min="0" step="0.1" value=${min} onInput=${e => setMin(e.target.value)} /></div>${error ? html`<p className="form-error">${error}</p>` : null}<div className="form-actions">${!isNew ? html`<button className="btn btn-danger" type="button" onClick=${deleteItem}>Supprimer</button>` : null}<button className="btn btn-secondary" type="button" onClick=${() => setEditing(null)}>Annuler</button><button className="btn btn-primary" type="submit">Enregistrer</button></div></form></div></div>` : null}
      </div>
      <div className=${'modal-overlay ' + (addingCategory ? 'is-open' : '')} onClick=${() => setAddingCategory(false)} aria-hidden=${!addingCategory}></div>
      <div className=${'modal ' + (addingCategory ? 'is-open' : '')} role="dialog" aria-modal="true" aria-hidden=${!addingCategory} aria-label="Ajouter une catégorie de stock">
        ${addingCategory ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">Nouvelle catégorie</h3><p className="panel-sub">Exemples : Softs, Liqueurs, Épicerie.</p></div><button className="icon-btn" type="button" onClick=${() => setAddingCategory(false)} aria-label="Fermer"><${Icon} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${addCategory}><div className="field"><label className="field-label" htmlFor="stock-category-name">Nom de la catégorie</label><input className="input" id="stock-category-name" value=${newCategoryName} onInput=${e => setNewCategoryName(e.target.value)} placeholder="Ex. Softs" autoFocus /></div>${categoryError ? html`<p className="form-error">${categoryError}</p>` : null}<div className="form-actions"><button className="btn btn-secondary" type="button" onClick=${() => setAddingCategory(false)}>Annuler</button><button className="btn btn-primary" type="submit">Ajouter</button></div></form></div></div>` : null}
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Reports
   ---------------------------------------------------------- */
function ReportsPage({ onRefresh, orders = [] }) {
  const [days, setDays] = useState(7);
  const now = Date.now();
  const start = now - days * 24 * 60 * 60 * 1000;
  const inPeriod = orders.filter(o => {
    const date = Date.parse(o.createdAt || '') || now;
    return date >= start && date <= now;
  });
  const validOrders = inPeriod.filter(o => o.status !== 'cancelled');
  const paidOrders = validOrders.filter(o => o.status === 'paid');
  const revenue = paidOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const avg = paidOrders.length ? revenue / paidOrders.length : 0;
  const paidByMethod = method => paidOrders
    .filter(o => (o.paymentMethod || 'Espèces') === method)
    .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const rows = [
    { label: 'Ventes encaissées', value: formatEur(revenue) },
    { label: 'Commandes', value: String(validOrders.length) },
    { label: 'Panier moyen encaissé', value: formatEur(avg) },
    { label: 'Espèces', value: formatEur(paidByMethod('Espèces')) },
    { label: 'Carte bancaire', value: formatEur(paidByMethod('Carte')) },
    { label: 'Mobile', value: formatEur(paidByMethod('Mobile')) },
    { label: 'Virement', value: formatEur(paidByMethod('Virement')) },
  ];
  const chartDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now - (6 - i) * 24 * 60 * 60 * 1000);
    const value = paidOrders
      .filter(o => new Date(o.paidAt || o.createdAt || now).toDateString() === date.toDateString())
      .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    return { d: date.toLocaleDateString('fr-FR', { weekday: 'short' }), v: value };
  });
  const maxChart = Math.max(1, ...chartDays.map(r => r.v));
  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Rapports"
          subtitle="Synthèse des performances de votre établissement."
          action=${html`<label className="btn btn-secondary"><${Icon} icon=${Calendar} size=${18} /><span>Période</span><select className="report-period-select" aria-label="Période du rapport" value=${days} onChange=${e => setDays(Number(e.target.value))}><option value="7">7 jours</option><option value="30">30 jours</option><option value="90">90 jours</option></select></label>`}
        />

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-brand"><${Icon} icon=${CircleDollarSign} size=${20} /></div><span className="stat-trend neutral">${paidOrders.length} encaissée${paidOrders.length > 1 ? 's' : ''}</span></div>
            <div className="stat-value">${formatEur(revenue)}</div>
            <div className="stat-label">Chiffre d’affaires (${days} j)</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-info"><${Icon} icon=${Receipt} size=${20} /></div><span className="stat-trend neutral">${validOrders.length} période</span></div>
            <div className="stat-value">${validOrders.length}</div>
            <div className="stat-label">Commandes</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-accent"><${Icon} icon=${TrendingUp} size=${20} /></div><span className="stat-trend neutral">moyenne</span></div>
            <div className="stat-value">${formatEur(avg)}</div>
            <div className="stat-label">Panier moyen</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-success"><${Icon} icon=${Users} size=${20} /></div><span className="stat-trend neutral">clients nommés</span></div>
            <div className="stat-value">${new Set(validOrders.map(o => phoneMatchKey(o.customer?.phone) || String(o.customer?.name || '').trim().toLowerCase()).filter(Boolean)).size}</div>
            <div className="stat-label">Clients servis</div>
          </div>
        </div>

        <div className="reports-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Ventes par jour</h3>
                <p className="panel-sub">Encaissements par jour · 7 derniers jours</p>
              </div>
            </div>
            <div className="report-bars">
              ${chartDays.map(r => html`
                <div className="report-bar-row" key=${r.d}>
                  <span className="report-bar-label">${r.d}</span>
                  <div className="report-bar-track">
                    <div className="report-bar-fill" style=${{ width: (r.v / maxChart * 100) + '%' }}></div>
                  </div>
                  <span className="report-bar-value">${formatEur(r.v)}</span>
                </div>
              `)}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Détail</h3>
                <p className="panel-sub">Résumé de la période</p>
              </div>
            </div>
            <div className="report-summary">
              ${rows.map(r => html`
                <div className="report-summary-row" key=${r.label}>
                  <span className="report-summary-label">${r.label}</span>
                  <span className="report-summary-value">${r.value}</span>
                </div>
              `)}
            </div>
          </div>
        </div>
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Settings & Notifications
   ---------------------------------------------------------- */
function SocialBrandIcon({ network, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': true };
  if (network === 'instagram') {
    return html`<svg ...${common}><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>`;
  }
  if (network === 'facebook') {
    return html`<svg ...${common}><path d="M14 8h2V4h-2a4 4 0 0 0-4 4v2H8v4h2v6h4v-6h2.5l.5-4H14V8Z" fill="currentColor"/></svg>`;
  }
  if (network === 'tiktok') {
    return html`<svg ...${common}><path d="M14 3v9.2a3.7 3.7 0 1 1-3-3.6V5.4a7 7 0 1 0 6.2 6.9V8.2c1.1.8 2.4 1.3 3.8 1.4V6.3A6.2 6.2 0 0 1 14 3Z" fill="currentColor"/></svg>`;
  }
  if (network === 'whatsapp') {
    return html`<svg ...${common}><path d="M12 4.2a7.8 7.8 0 0 0-6.8 11.6L4 20l4.3-1.1A7.8 7.8 0 1 0 12 4.2Z" stroke="currentColor" strokeWidth="1.7"/><path d="M9.3 8.7c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2.1.4 0 .6l-.3.5c-.1.2-.3.4-.1.7.2.3.8 1.3 1.8 2.1 1.2 1 2.1 1.3 2.4 1.1l.6-.7c.2-.2.4-.2.6-.1l1.7.8c.4.2.5.4.5.6v.5c0 .3-.2.8-.8 1.1-.6.3-1.3.3-2.2.1-1.9-.5-4.2-2.2-5.5-4.2-1-1.4-1.4-2.7-1.2-3.7.1-.5.4-1 .7-1.2Z" fill="currentColor"/></svg>`;
  }
  return null;
}

function socialLinksFromSettings(settings) {
  const s = settings || loadSettings();
  const map = [
    { key: 'instagram', label: 'Instagram' },
    { key: 'facebook', label: 'Facebook' },
    { key: 'tiktok', label: 'TikTok' },
    { key: 'whatsapp', label: 'WhatsApp' },
  ];
  return map
    .map(n => ({ ...n, url: normalizeSocialUrl((s.socials || {})[n.key], n.key) }))
    .filter(n => !!n.url);
}

function SettingsPage({ preferences, setPreferences, settings, setSettings, showToast = () => {}, notifPermission = 'default', requestNotifPermission = async () => {} }) {
  const [saved, setSaved] = useState(false);
  const [testingSound, setTestingSound] = useState('');
  const [dirty, setDirty] = useState(false);

  const markDirty = () => { setDirty(true); setSaved(false); };
  const setField = (key, value) => { setSettings(prev => ({ ...prev, [key]: value })); markDirty(); };
  const setSocial = (key, value) => { setSettings(prev => ({ ...prev, socials: { ...prev.socials, [key]: value } })); markDirty(); };
  const togglePreference = (key) => {
    const next = { ...preferences, [key]: !preferences[key] };
    setPreferences(next);
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(next)); }
    catch (error) { reportAppError('Sauvegarde des préférences impossible.', error); }
    const labels = { autoPrint: 'Impression automatique', notifyOrders: 'Alertes nouvelles commandes', compactMode: 'Mode compact' };
    showToast((labels[key] || 'Préférence') + (next[key] ? ' activée.' : ' désactivée.'), 'success', { title: 'Préférence enregistrée' });
  };

  const onSave = (e) => {
    e.preventDefault();
    const cleaned = {
      ...settings,
      currency: 'USD',
      vatRate: Number.isFinite(Number(settings.vatRate)) ? Math.min(100, Math.max(0, Number(settings.vatRate))) : 10,
      loyalty: {
        amount: Math.max(0.01, Number(settings.loyalty?.amount) || 10),
        points: Math.max(1, Math.floor(Number(settings.loyalty?.points) || 1)),
      },
      socials: {
        instagram: normalizeSocialUrl(settings.socials.instagram, 'instagram'),
        facebook: normalizeSocialUrl(settings.socials.facebook, 'facebook'),
        tiktok: normalizeSocialUrl(settings.socials.tiktok, 'tiktok'),
        whatsapp: normalizeSocialUrl(settings.socials.whatsapp, 'whatsapp'),
      }
    };
    setSettings(cleaned);
    saveSettings(cleaned);
    setSaved(true);
    setDirty(false);
    showToast('Réglages enregistrés.', 'success', { title: 'Validation' });
    setTimeout(() => setSaved(false), 1800);
  };

  const prefItems = [
    { key: 'autoPrint', label: 'Impression automatique', desc: 'Imprime le ticket après un encaissement validé.', icon: Receipt },
    { key: 'sync', label: 'Synchronisation en temps réel', desc: 'Met à jour les commandes automatiquement entre onglets.', icon: RefreshCw },
    { key: 'pullToRefresh', label: 'Pull-to-refresh mobile', desc: 'Permet d’actualiser les listes en tirant vers le bas.', icon: Download },
    { key: 'compactMode', label: 'Mode compact', desc: 'Réduit les espacements pour afficher plus d’éléments.', icon: Settings },
  ];

  return html`
    <div className="page settings-page">
      <div className="settings-hero">
        <div className="settings-hero-left">
          <h2 className="section-title">Configuration du restaurant</h2>
          <p className="section-subtitle">Coordonnées, facturation et comportement de l’application.</p>
        </div>
      </div>

      <form id="settings-form" className="settings-layout" onSubmit=${onSave}>
        <div className="settings-main">
          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-brand"><${Icon} icon=${Store} size=${18} /></div>
              <div>
                <h3 className="panel-title">Établissement</h3>
                <p className="panel-sub">Informations affichées sur les documents et le menu client.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field settings-field-span-2">
                  <label className="field-label" htmlFor="r-name">Nom du restaurant</label>
                  <input className="input" id="r-name" type="text" placeholder="Ex. Le Comptoir" value=${settings.restaurantName} onInput=${(e) => setField('restaurantName', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="r-phone">Téléphone</label>
                  <input className="input" id="r-phone" type="tel" placeholder="+243 ..." value=${settings.phone} onInput=${(e) => setField('phone', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="r-addr">Adresse</label>
                  <input className="input" id="r-addr" type="text" placeholder="Adresse de l’établissement" value=${settings.address} onInput=${(e) => setField('address', e.target.value)} />
                  <p className="field-hint">Cette adresse sera imprimée sur les factures.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-accent"><${Icon} icon=${Receipt} size=${18} /></div>
              <div>
                <h3 className="panel-title">Facturation & taxes</h3>
                <p className="panel-sub">Paramètres appliqués au comptoir, aux commandes et aux factures.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field">
                  <label className="field-label">Devise</label>
                  <div className="settings-readonly-value">
                    <span className="settings-readonly-badge">USD</span>
                    <span className="settings-readonly-text">Dollar américain <span className="muted">($)</span></span>
                  </div>
                  <p className="field-hint">Devise utilisée dans toute l’application.</p>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="vat-rate">Taux de TVA</label>
                  <div className="settings-input-suffix-wrap">
                    <input className="input" id="vat-rate" type="number" min="0" max="100" step="0.1" value=${settings.vatRate} onInput=${(e) => setField('vatRate', e.target.value)} />
                    <span className="settings-input-suffix">%</span>
                  </div>
                  <p className="field-hint">Les prix saisis sont traités en TTC.</p>
                </div>
              </div>
              <p className="settings-inline-note"><${Icon} icon=${Info} size=${15} /> La devise de l’application est fixée à USD.</p>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-neutral"><${Icon} icon=${Printer} size=${18} /></div>
              <div>
                <h3 className="panel-title">Imprimante</h3>
                <p className="panel-sub">Choisissez l’imprimante utilisée pour les factures.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <p className="settings-pref-desc">La liste des imprimantes est fournie par Chrome et votre système. Le choix effectué dans la fenêtre d’impression est mémorisé par le navigateur.</p>
              <button type="button" className="btn btn-secondary" style=${{marginTop:'16px'}} onClick=${openPrinterSelectionDialog}>
                <${Icon} icon=${Printer} size=${17} />
                <span>Choisir une imprimante</span>
              </button>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-warn"><${Icon} icon=${Gift} size=${18} /></div>
              <div>
                <h3 className="panel-title">Programme de fidélité</h3>
                <p className="panel-sub">Définissez la règle d’attribution des points clients.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field">
                  <label className="field-label" htmlFor="loy-amount">Montant dépensé</label>
                  <div className="settings-input-suffix-wrap">
                  <input className="input" id="loy-amount" type="number" min="1" step="0.01" value=${settings.loyalty.amount} onInput=${(e) => { setSettings(prev => ({...prev, loyalty: {...prev.loyalty, amount: e.target.value}})); markDirty(); }} />
                    <span className="settings-input-suffix">${getCurrencyMeta(settings.currency).code}</span>
                  </div>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="loy-points">Points attribués</label>
                  <div className="settings-input-suffix-wrap">
                  <input className="input" id="loy-points" type="number" min="1" step="1" value=${settings.loyalty.points} onInput=${(e) => { setSettings(prev => ({...prev, loyalty: {...prev.loyalty, points: e.target.value}})); markDirty(); }} />
                    <span className="settings-input-suffix">pt</span>
                  </div>
                </div>
              </div>
              <div className="settings-loyalty-preview">
                <${Icon} icon=${Info} size=${16} />
                <span><strong>${settings.loyalty.points || 1} point(s)</strong> pour chaque <strong>${formatMoney(Number(settings.loyalty.amount) || 0, settings.currency)}</strong> dépensé. 1 point = 1 $ de bonus.</span>
              </div>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-info"><${Icon} icon=${Globe} size=${18} /></div>
              <div>
                <h3 className="panel-title">Réseaux sociaux</h3>
                <p className="panel-sub">Liens proposés au client après validation d’une commande.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field">
                  <label className="field-label" htmlFor="s-ig">Instagram</label>
                  <input className="input" id="s-ig" type="text" placeholder="@compte ou lien complet" value=${settings.socials.instagram} onInput=${(e) => setSocial('instagram', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="s-fb">Facebook</label>
                  <input className="input" id="s-fb" type="text" placeholder="Nom de page ou lien complet" value=${settings.socials.facebook} onInput=${(e) => setSocial('facebook', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="s-tt">TikTok</label>
                  <input className="input" id="s-tt" type="text" placeholder="@compte ou lien complet" value=${settings.socials.tiktok} onInput=${(e) => setSocial('tiktok', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="s-wa">WhatsApp</label>
                  <input className="input" id="s-wa" type="text" placeholder="+243 ..." value=${settings.socials.whatsapp} onInput=${(e) => setSocial('whatsapp', e.target.value)} />
                </div>
              </div>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-brand"><${Icon} icon=${Bell} size=${18} /></div>
              <div>
                <h3 className="panel-title">Notifications</h3>
                <p className="panel-sub">Autorisez les alertes et choisissez un son fort pour les nouvelles commandes.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="notif-settings-block">
                <div className="notif-settings-permission">
                  <div className="notif-settings-permission-text">
                    <span className="settings-pref-label">Notifications du navigateur</span>
                    <span className="settings-pref-desc">
                      ${notifPermission === 'granted'
                        ? 'Autorisées. Vous recevrez les alertes de commande.'
                        : notifPermission === 'denied'
                          ? 'Bloquées dans le navigateur. Autorisez-les depuis les réglages du site.'
                          : notifPermission === 'unsupported'
                            ? 'Non disponibles sur ce navigateur.'
                          : notifPermission === 'insecure'
                            ? 'Indisponibles sur cette adresse. Ouvrez l’application via HTTPS ou localhost.'
                            : 'Activez les notifications depuis ce bouton. Le navigateur ne demandera l’autorisation qu’après votre clic.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className=${'btn ' + (notifPermission === 'granted' ? 'btn-secondary' : 'btn-primary') + ' notif-activate-btn'}
                    onClick=${() => requestNotifPermission()}
                    disabled=${notifPermission === 'unsupported' || notifPermission === 'denied' || notifPermission === 'insecure'}
                  >
                    <${Icon} icon=${Bell} size=${16} />
                    <span>${notifPermission === 'granted' ? 'Notifications actives' : notifPermission === 'denied' ? 'À autoriser dans le navigateur' : notifPermission === 'insecure' ? 'Adresse sécurisée requise' : notifPermission === 'unsupported' ? 'Non disponibles' : 'Activer les notifications'}</span>
                  </button>
                </div>

                <label className="settings-pref-row notif-app-alert-row">
                  <div className="settings-pref-text">
                    <span className="settings-pref-label">Alertes de nouvelles commandes</span>
                    <span className="settings-pref-desc">Affiche une alerte dans l’application à chaque nouvelle commande.</span>
                  </div>
                  <span className=${'switch ' + (preferences.notifyOrders ? 'is-on' : '')}>
                    <input type="checkbox" checked=${!!preferences.notifyOrders} onChange=${() => togglePreference('notifyOrders')} aria-label="Alertes de nouvelles commandes" />
                    <span className="switch-slider"></span>
                  </span>
                </label>

                <div className="notif-sound-block">
                  <div className="notif-sound-head">
                    <div>
                      <p className="settings-pref-label">Son de notification</p>
                      <p className="settings-pref-desc">Choisissez un son. Cliquez sur le haut-parleur pour écouter un extrait.</p>
                    </div>
                    <span className="notif-sound-count">${NOTIFICATION_SOUNDS.length} sons</span>
                  </div>
                  <div className="notif-sound-list" role="radiogroup" aria-label="Son de notification">
                    ${NOTIFICATION_SOUNDS.map(sound => {
                      const selected = (settings.notificationSound || 'classique') === sound.id;
                      return html`
                        <label className=${'notif-sound-row ' + (selected ? 'is-selected' : '')} key=${sound.id}>
                          <input
                            type="radio"
                            name="notificationSound"
                            className="notif-sound-radio"
                            checked=${selected}
                            onChange=${() => {
                              const next = { ...settings, notificationSound: sound.id };
                              setSettings(next);
                              markDirty();
                            }}
                          />
                          <span className=${'notif-sound-check ' + (selected ? 'is-selected' : '')} aria-hidden="true"></span>
                          <span className="notif-sound-name">${sound.label}</span>
                          ${sound.id === (settings.notificationSound || 'classique') ? html`<span className="notif-sound-tag">Actuel</span>` : null}
                          <button
                            type="button"
                            className=${'icon-btn notif-sound-preview-btn ' + (testingSound === sound.id ? 'is-playing' : '')}
                            aria-label=${'Écouter ' + sound.label}
                            title=${'Écouter ' + sound.label}
                            onClick=${(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setTestingSound(sound.id);
                              previewNotificationSound(sound.id);
                              setTimeout(() => setTestingSound(curr => curr === sound.id ? '' : curr), 1200);
                            }}
                          >
                            <${Icon} icon=${Volume2} size=${18} />
                          </button>
                        </label>
                      `;
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="settings-side">
          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-neutral"><${Icon} icon=${Settings} size=${18} /></div>
              <div>
                <h3 className="panel-title">Préférences</h3>
                <p className="panel-sub">Comportement de l’application.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body settings-prefs-list">
              ${prefItems.map(item => html`
                <label className="settings-pref-row" key=${item.key}>
                  <div className="settings-pref-text">
                    <span className="settings-pref-label">${item.label}</span>
                    <span className="settings-pref-desc">${item.desc}</span>
                  </div>
                  <span className=${'switch ' + (preferences[item.key] ? 'is-on' : '')}>
                    <input type="checkbox" checked=${!!preferences[item.key]} onChange=${() => togglePreference(item.key)} aria-label=${item.label} />
                    <span className="switch-slider"></span>
                  </span>
                </label>
              `)}
            </div>
          </section>

        </div>
        <div className="settings-save-bar">
          <span className=${'settings-save-state ' + (saved ? 'is-saved' : '')}>
            <span className="settings-save-dot"></span>
            ${saved ? 'Modifications enregistrées' : dirty ? 'Modifications non enregistrées' : 'Tous les réglages sont à jour'}
          </span>
          <button className="btn btn-primary" type="submit" disabled=${!dirty && !saved}>
            <${Icon} icon=${Check} size=${18} />
            <span>${saved ? 'Enregistré' : 'Enregistrer les modifications'}</span>
          </button>
        </div>
      </form>
    </div>
  `;
}

function NotificationsPage({ notifications, onRefresh }) {
  const iconFor = (type) => type === 'order' ? ClipboardList : type === 'stock' ? Package : Bell;
  return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader} title="Notifications" subtitle="Alertes commandes, stocks et système." />
        <div className="panel">
          <div className="notif-list">
            ${notifications.length === 0 ? html`<${EmptyState} icon=${Bell} title="Aucune notification" text="Les alertes de commandes, stocks et système apparaîtront ici." />` : notifications.map(n => html`
              <div className=${'notif-item ' + (n.read ? '' : 'is-unread')} key=${n.id}>
                <div className=${'notif-icon type-' + n.type}><${Icon} icon=${iconFor(n.type)} size=${18} /></div>
                <div className="notif-body">
                  <p className="notif-title">${n.title}</p>
                  <p className="notif-desc">${n.desc}</p>
                </div>
                <span className="notif-time">${n.time}</span>
              </div>
            `)}
          </div>
        </div>
      </div>
    <//>
  `;
}

/* ----------------------------------------------------------
   Mount
   ---------------------------------------------------------- */
function cleanupLegacyDemoData() {
  const migrationKey = tenantKey('legacy_demo_cleanup_v1');
  if (localStorage.getItem(migrationKey)) return;
  const demoOrderIds = new Set(['#1037', '#1038', '#1039', '#1040', '#1041', '#1042']);
  const demoNames = new Set(['aline mbuyi', 'patrick ilunga', 'grâce kabeya', 'david tshibangu', 'sarah lunda', 'jean kalala']);
  const isDemoOrder = order => demoOrderIds.has(order?.id) || demoNames.has(String(order?.customer?.name || '').trim().toLocaleLowerCase('fr'));
  try {
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    if (Array.isArray(orders)) saveOrders(orders.filter(order => !isDemoOrder(order)));
  } catch (e) { reportAppError('Nettoyage des anciennes commandes de démo impossible.', e); }
  try {
    const orders = JSON.parse(localStorage.getItem(QR_ORDERS_KEY) || '[]');
    if (Array.isArray(orders)) saveQrOrders(orders.filter(order => !isDemoOrder(order)));
  } catch (e) { reportAppError('Nettoyage des anciennes commandes QR de démo impossible.', e); }
  try {
    const entries = JSON.parse(localStorage.getItem(CASH_KEY) || '[]');
    if (Array.isArray(entries)) saveCashEntries(entries.filter(entry => !demoOrderIds.has(entry?.orderId) && !String(entry?.id || '').startsWith('seed-') && entry?.source !== 'démo'));
  } catch (e) { reportAppError('Nettoyage des anciennes écritures caisse de démo impossible.', e); }
  try {
    const customers = JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || '[]');
    if (Array.isArray(customers)) saveCustomers(customers.filter(customer => !demoNames.has(String(customer?.name || '').trim().toLocaleLowerCase('fr'))));
  } catch (e) { reportAppError('Nettoyage des anciens clients de démo impossible.', e); }
  try {
    const customer = JSON.parse(localStorage.getItem(CUSTOMER_KEY) || 'null');
    if (demoNames.has(String(customer?.name || '').trim().toLocaleLowerCase('fr'))) localStorage.removeItem(CUSTOMER_KEY);
  } catch (e) { reportAppError('Lecture du profil client local impossible pendant le nettoyage.', e); try { localStorage.removeItem(CUSTOMER_KEY); } catch (removeError) { reportAppError('Suppression du profil client local invalide impossible.', removeError); } }
  const activeOrderKeys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index)).filter(key => key && key.startsWith(tenantKey('active_qr_order_')));
  activeOrderKeys.forEach(key => { if (demoOrderIds.has(localStorage.getItem(key))) localStorage.removeItem(key); });
  localStorage.setItem(migrationKey, '1');
}
cleanupLegacyDemoData();

migrateOrderNumbers();
migrateLoyaltyRule();
migrateInventoryTracking();
const root = createRoot(document.getElementById('root'));
const menuParams = getMenuParams();
if (menuParams.menu) {
  root.render(html`
    <${DialogProvider}>
      <${ClientMenuPage} tableName=${menuParams.table} tableToken=${menuParams.tableToken} />
    <//>
  `);
} else {
  root.render(html`
    <${DialogProvider}>
      <${FirebaseAdminGate} />
    <//>
  `);
}
