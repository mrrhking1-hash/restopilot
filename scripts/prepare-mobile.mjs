import { cp, mkdir, rm } from 'node:fs/promises';

const webFiles = [
  'index.html',
  'styles.css',
  'app.bundle.js',
  'manifest.webmanifest',
  'sw.js',
  'assets',
];

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });

for (const file of webFiles) {
  await cp(file, `www/${file}`, { recursive: true });
}

console.log('Fichiers web préparés dans www/ pour Capacitor.');
