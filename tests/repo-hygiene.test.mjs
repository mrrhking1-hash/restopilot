import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('viewport allows pinch zoom on every screen', () => {
  const indexHtml = read('index.html');
  const viewport = indexHtml.match(/<meta name="viewport" content="([^"]+)"/);
  assert.ok(viewport, 'viewport meta tag present');
  assert.match(viewport[1], /width=device-width/);
  assert.match(viewport[1], /initial-scale=1/);
  assert.doesNotMatch(viewport[1], /user-scalable\s*=\s*(no|0)/i);
  assert.doesNotMatch(viewport[1], /maximum-scale\s*=\s*1(?:\.0)?\b/i);
  assert.doesNotMatch(indexHtml, /user-scalable\s*=\s*(no|0)/i);
});

test('styles do not disable pinch zoom on the public menu', () => {
  const css = read('styles.css');
  assert.doesNotMatch(css, /touch-action:\s*pan-x\s+pan-y\s*;/);
  assert.match(css, /\.public-menu\s*\{\s*touch-action:\s*pan-x\s+pan-y\s+pinch-zoom;\s*\}/);
});

test('scripts never restrict the viewport zoom', () => {
  const app = read('app.js');
  assert.doesNotMatch(app, /user-scalable\s*=\s*no/i);
  assert.doesNotMatch(app, /maximum-scale\s*=\s*1(?:\\.0)?\\b/i);
});

test('app uses accessible in-app dialogs instead of native browser modals', () => {
  const source = read('app.js');
  const withoutComments = source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(withoutComments, /(?<![.\w])(?:confirm|prompt|alert)\s*\(/);
  assert.match(source, /role="dialog"/);
  assert.match(source, /aria-modal="true"/);
  assert.match(source, /DialogProvider/);
});

test('service worker precaches only files that exist and registers fresh', () => {
  const sw = read('sw.js');
  const indexHtml = read('index.html');
  const paths = [...sw.matchAll(/'([^']+\.(?:html|css|js|webmanifest|jpe?g|png|svg|wav|mp3))'/g)].map(match => match[1]);
  assert.ok(paths.includes('index.html'));
  assert.ok(paths.includes('app.bundle.js'));
  assert.ok(paths.includes('styles.css'));
  for (const relativePath of paths) {
    assert.equal(fs.existsSync(path.join(root, relativePath)), true, 'precache asset must exist: ' + relativePath);
  }
  assert.match(indexHtml, /serviceWorker\.register\('\.\/sw\.js',\s*\{\s*updateViaCache:\s*'none'\s*\}\)/);
});

test('local secrets file stays ignored by git', () => {
  const gitignore = read('.gitignore');
  assert.match(gitignore, /^README\.local\.md$/m);
  const readme = read('README.md');
  assert.doesNotMatch(readme, /Mot de passe\s*:/);
});

test('Firestore rules keep table token checks and the legacy QR grace window', () => {
  const rules = read('firestore.rules');
  assert.match(rules, /publicTables/);
  assert.match(rules, /legacyGraceWindow/);
  assert.match(rules, /timestamp\.date\(2027, 6, 30\)/);
  assert.match(rules, /clientUid/);
});
