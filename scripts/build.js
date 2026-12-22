import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { assets } from './assets.js';

const root = new URL('../', import.meta.url);
const target = new URL('dist/server/', root);
await mkdir(target, { recursive: true });
const entries = await Promise.all(Object.entries(assets).map(async ([file, type]) => {
  const bytes = await readFile(new URL('public' + file, root));
  return [file, { type, bytes: bytes.toString('base64') }];
}));
const app = await readFile(new URL('server/app.js', root), 'utf8');
await writeFile(new URL('index.js', target), 'const ASSETS = ' + JSON.stringify(Object.fromEntries(entries)) + ';\n' + app);
