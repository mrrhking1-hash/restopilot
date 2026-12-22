import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

class FakeResponse {
  constructor(body, { ok = true, status = 200, type = 'basic' } = {}) {
    this.body = body;
    this.ok = ok;
    this.status = status;
    this.type = type;
  }
  clone() { return new FakeResponse(this.body, { ok: this.ok, status: this.status, type: this.type }); }
  static error() { return new FakeResponse('', { ok: false, status: 0, type: 'error' }); }
}

class FakeRequest {
  constructor(input, init = {}) {
    const url = typeof input === 'string' ? input : input.url;
    this.url = new URL(url, 'https://example.test/restopilot/').href;
    this.method = init.method || 'GET';
    this.mode = init.mode || 'cors';
    this.headers = new Map(Object.entries(init.headers || {}));
  }
}

function loadServiceWorker({ failingPath = '' } = {}) {
  const listeners = {};
  const cacheStore = new Map(); // cacheName -> Map(url -> response)
  let fetchMode = 'online';
  const fakeFetch = async input => {
    const url = typeof input === 'string' ? input : input.url;
    if (fetchMode === 'offline') throw new Error('offline');
    if (failingPath && url.includes(failingPath)) {
      return new FakeResponse('', { ok: false, status: 404, type: 'basic' });
    }
    return new FakeResponse('network:' + url, { ok: true, status: 200, type: 'basic' });
  };
  const caches = {
    async open(name) {
      if (!cacheStore.has(name)) cacheStore.set(name, new Map());
      const map = cacheStore.get(name);
      return {
        async addAll(requests) {
          for (const req of requests) {
            const res = await fakeFetch(req);
            if (!res.ok) throw new Error('precache failed ' + req.url);
            map.set(req.url, res);
          }
        },
        async put(key, res) {
          const url = typeof key === 'string' ? new URL(key, 'https://example.test/restopilot/').href : key.url;
          map.set(url, res);
        },
        async match(key) {
          const url = typeof key === 'string' ? new URL(key, 'https://example.test/restopilot/').href : key.url;
          return map.get(url);
        },
      };
    },
    async keys() { return [...cacheStore.keys()]; },
    async delete(name) { return cacheStore.delete(name); },
  };
  const self = {
    location: { href: 'https://example.test/restopilot/sw.js', origin: 'https://example.test' },
    registration: { scope: 'https://example.test/restopilot/' },
    addEventListener(type, fn) { listeners[type] = fn; },
    async skipWaiting() { self._skipped = true; },
    clients: {
      async claim() { self._claimed = true; },
      async matchAll() { return []; },
      async openWindow() {},
    },
  };
  const context = {
    self,
    caches,
    fetch: fakeFetch,
    Request: FakeRequest,
    Response: FakeResponse,
    URL,
    AbortController,
    setTimeout,
    clearTimeout,
    console,
    clients: self.clients,
  };
  const source = fs.readFileSync(path.resolve('sw.js'), 'utf8');
  const versionMatch = source.match(/const CACHE_VERSION = '([^']+)'/);
  if (!versionMatch) throw new Error('CACHE_VERSION not found in sw.js');
  const cacheVersion = versionMatch[1];
  vm.runInNewContext(source, context);

  async function dispatchLifecycle(type) {
    const waits = [];
    listeners[type]({ waitUntil(promise) { waits.push(promise); } });
    await Promise.all(waits);
  }
  async function dispatchFetch(url, { mode = 'cors', method = 'GET', headers = {} } = {}) {
    let responsePromise = null;
    const waits = [];
    listeners.fetch({
      request: new FakeRequest(url, { mode, method, headers }),
      respondWith(promise) { responsePromise = promise; },
      waitUntil(promise) { waits.push(promise); },
    });
    if (!responsePromise) return { intercepted: false };
    const response = await responsePromise;
    await Promise.allSettled(waits);
    return { intercepted: true, response };
  }

  return {
    caches,
    cacheStore,
    self,
    setFetchMode(mode) { fetchMode = mode; },
    dispatchLifecycle,
    dispatchFetch,
    async install({ expectedMinEntries = 16 } = {}) {
      cacheStore.set('restopilot-shell-v3-old', new Map([['old', new FakeResponse('old')]]));
      await dispatchLifecycle('install');
      const shellCache = 'restopilot-shell-' + cacheVersion;
      assert.ok(cacheStore.has(shellCache), 'new versioned cache created at install');
      const shellMap = cacheStore.get(shellCache);
      assert.ok(shellMap.size >= expectedMinEntries, 'app shell + menu images precached');
      assert.equal(self._skipped, true, 'skipWaiting called');
      await dispatchLifecycle('activate');
      assert.equal(cacheStore.has('restopilot-shell-v3-old'), false, 'old cache deleted on activate');
      assert.equal(self._claimed, true, 'clients.claim called');
      assert.equal(shellMap.has('https://example.test/restopilot/app.bundle.js'), true, 'bundle precached without query');
      assert.equal(shellMap.has('https://example.test/restopilot/styles.css'), true, 'styles precached');
      return shellMap;
    },
  };
}

test('service worker precaches the shell and serves navigation/assets offline', async () => {
  const sw = loadServiceWorker();
  const shellMap = await sw.install();
  assert.equal(shellMap.has('https://example.test/restopilot/assets/menu/burger-maison.jpg'), true, 'menu image precached');

  sw.setFetchMode('offline');
  let result = await sw.dispatchFetch('https://example.test/restopilot/index.html?menu=1&table=Table%201', { mode: 'navigate' });
  assert.equal(result.intercepted, true);
  assert.equal(result.response.ok, true);
  assert.equal(result.response.body, 'network:https://example.test/restopilot/index.html', 'offline navigation served from cached index.html');

  sw.setFetchMode('online');
  result = await sw.dispatchFetch('https://example.test/restopilot/', { mode: 'navigate' });
  assert.equal(result.intercepted, true);
  assert.equal(result.response.body.startsWith('network:'), true, 'online navigation goes to network');
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(shellMap.get('https://example.test/restopilot/index.html').body.startsWith('network:'), true, 'navigation response refreshes cached index');

  sw.setFetchMode('offline');
  result = await sw.dispatchFetch('https://example.test/restopilot/app.bundle.js?v=ux-a11y-1');
  assert.equal(result.intercepted, true);
  assert.equal(result.response.body, 'network:https://example.test/restopilot/app.bundle.js', 'versioned bundle served from cache ignoring query');
  result = await sw.dispatchFetch('https://example.test/restopilot/styles.css?v=ux-a11y-1');
  assert.equal(result.intercepted, true);
  assert.equal(result.response.ok, true, 'versioned css served from cache ignoring query');

  sw.setFetchMode('online');
  result = await sw.dispatchFetch('https://example.test/restopilot/assets/sounds/gong.wav');
  assert.equal(result.intercepted, true);
  assert.equal(result.response.body.startsWith('network:'), true, 'new runtime asset fetched from network');
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(shellMap.has('https://example.test/restopilot/assets/sounds/gong.wav'), true, 'runtime asset cached');
  sw.setFetchMode('offline');
  result = await sw.dispatchFetch('https://example.test/restopilot/assets/sounds/gong.wav');
  assert.equal(result.intercepted, true);
  assert.equal(result.response.body.startsWith('network:'), true, 'runtime asset served offline after first load');

  result = await sw.dispatchFetch('https://firestore.googleapis.com/google.firestore.v1.Firestore/Listen/channel');
  assert.equal(result.intercepted, false, 'cross-origin Firestore request not intercepted');
  result = await sw.dispatchFetch('https://example.test/restopilot/sw.js');
  assert.equal(result.intercepted, false, 'sw.js not intercepted');

  result = await sw.dispatchFetch('https://example.test/restopilot/x', { method: 'POST' });
  assert.equal(result.intercepted, false, 'POST requests not intercepted');
});

test('service worker install still succeeds if an optional menu image is unavailable', async () => {
  const sw = loadServiceWorker({ failingPath: 'burger-maison.jpg' });
  const shellMap = await sw.install({ expectedMinEntries: 15 });
  assert.equal(shellMap.has('https://example.test/restopilot/assets/menu/burger-maison.jpg'), false);
  assert.equal(shellMap.has('https://example.test/restopilot/index.html'), true);
});
