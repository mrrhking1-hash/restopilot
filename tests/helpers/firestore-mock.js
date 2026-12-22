// In-memory Firestore mock for testing firestore-sync.js
export const server = {
  docs: new Map(), // path -> data
  listeners: new Set(),
  writes: [],
  deletes: [],
};

function clone(v) {
  return v === undefined ? v : JSON.parse(JSON.stringify(v));
}

function childrenOf(colPath) {
  const prefix = colPath + '/';
  const out = [];
  for (const [path, data] of server.docs.entries()) {
    if (!path.startsWith(prefix)) continue;
    const rest = path.slice(prefix.length);
    if (rest.includes('/')) continue;
    out.push({ id: rest, path, data });
  }
  return out;
}

function makeSnap(entries, changes) {
  return {
    docs: entries.map(e => ({ id: e.id, exists: () => true, data: () => clone(e.data) })),
    forEach(fn) {
      entries.forEach(e => fn({
        id: e.id,
        exists: () => true,
        data: () => clone(e.data),
        metadata: { hasPendingWrites: false },
      }));
    },
    docChanges() {
      return changes || entries.map(e => ({
        type: 'added',
        doc: { id: e.id, data: () => clone(e.data), metadata: { hasPendingWrites: false } },
      }));
    },
    metadata: { hasPendingWrites: false },
  };
}

function emit(path) {
  for (const listener of [...server.listeners]) {
    if (!listener.active) continue;
    if (listener.type === 'collection' && listener.path === path) listener.cb(makeSnap(childrenOf(path)));
    if (listener.type === 'query' && listener.path === path) listener.cb(makeSnap(runQuery(listener)));
  }
}

function runQuery(q) {
  let entries = childrenOf(q.path).filter(e => e.data && Object.prototype.hasOwnProperty.call(e.data, q.orderField));
  entries.sort((a, b) => {
    const av = a.data[q.orderField];
    const bv = b.data[q.orderField];
    if (av === bv) return 0;
    return q.dir === 'desc' ? (av < bv ? 1 : -1) : (av < bv ? -1 : 1);
  });
  if (q.limit) entries = entries.slice(0, q.limit);
  return entries;
}

export function collection(_db, ...segments) {
  return { __type: 'collection', path: segments.join('/') };
}

export function doc(_db, ...segments) {
  return { __type: 'doc', path: segments.join('/') };
}

export function query(col, ...constraints) {
  const q = { __type: 'query', path: col.path };
  constraints.forEach(c => {
    if (c.__order) { q.orderField = c.field; q.dir = c.dir; }
    if (c.__limit) q.limit = c.n;
  });
  return q;
}

export function orderBy(field, dir = 'asc') {
  return { __order: true, field, dir };
}

export function limit(n) {
  return { __limit: true, n };
}

export function serverTimestamp() {
  return { __serverTimestamp: true };
}

export async function getDocs(ref) {
  if (ref.__type === 'query') return makeSnap(runQuery(ref));
  return makeSnap(childrenOf(ref.path));
}

export async function getDoc(ref) {
  const data = server.docs.get(ref.path);
  return {
    id: ref.path.slice(ref.path.lastIndexOf('/') + 1),
    exists: () => data !== undefined,
    data: () => (data === undefined ? undefined : clone(data)),
  };
}

export async function setDoc(ref, data) {
  const path = ref.path;
  const clean = clone(data);
  const walk = value => {
    if (value && typeof value === 'object') {
      if (value.__serverTimestamp) return new Date().toISOString();
      Object.keys(value).forEach(key => { value[key] = walk(value[key]); });
    }
    return value;
  };
  server.docs.set(path, walk(clean));
  server.writes.push({ path, data: clean });
  const parent = path.slice(0, path.lastIndexOf('/'));
  queueMicrotask(() => emit(parent));
}

export async function deleteDoc(ref) {
  const path = ref.path;
  server.docs.delete(path);
  server.deletes.push({ path });
  const parent = path.slice(0, path.lastIndexOf('/'));
  queueMicrotask(() => emit(parent));
}

export function onSnapshot(ref, cb, errCb) {
  const listener = {
    active: true,
    type: ref.__type,
    path: ref.path,
    orderField: ref.orderField,
    dir: ref.dir,
    limit: ref.limit,
    cb,
    errCb,
  };
  server.listeners.add(listener);
  queueMicrotask(() => {
    if (!listener.active) return;
    if (listener.type === 'query') cb(makeSnap(runQuery(listener)));
    else cb(makeSnap(childrenOf(listener.path)));
  });
  return () => {
    listener.active = false;
    server.listeners.delete(listener);
  };
}

export function resetServer() {
  server.docs.clear();
  server.listeners.clear();
  server.writes.length = 0;
  server.deletes.length = 0;
}
