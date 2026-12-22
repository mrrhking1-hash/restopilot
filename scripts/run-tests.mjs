import { build } from 'esbuild';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const testsDir = path.join(root, 'tests');
const outDir = await mkdtemp(path.join(tmpdir(), 'restopilot-tests-'));

try {
  const testFiles = (await readdir(testsDir))
    .filter(name => name.endsWith('.test.mjs'))
    .map(name => path.join(testsDir, name));

  if (!testFiles.length) {
    console.error('Aucun fichier de test trouvé dans tests/.');
    process.exit(1);
  }

  await build({
    entryPoints: testFiles,
    outdir: outDir,
    outExtension: { '.js': '.mjs' },
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
    alias: {
      'firebase/firestore': path.join(testsDir, 'helpers', 'firestore-mock.js'),
    },
    logLevel: 'warning',
  });

  const builtFiles = (await readdir(outDir))
    .filter(name => name.endsWith('.test.mjs'))
    .map(name => path.join(outDir, name));
  if (!builtFiles.length) {
    console.error('La compilation des tests n’a produit aucun fichier.');
    process.exit(1);
  }

  const result = spawnSync(process.execPath, ['--test', ...builtFiles], {
    cwd: root,
    stdio: 'inherit',
  });
  process.exitCode = result.status ?? 1;
} finally {
  await rm(outDir, { recursive: true, force: true });
}
