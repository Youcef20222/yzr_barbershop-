import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { assets } from './assets.js';
import { openDatabase } from './sqlite.js';
import worker from '../server/app.js';

if (!process.argv.includes('--demo')) throw new Error('Ce serveur est destiné à la démonstration locale.');
const store = new URL('../.data/', import.meta.url);
await mkdir(store, { recursive: true });
const env = {
  DEMO_MODE: '1',
  DEMO_EMAIL_RECIPIENT: process.env.DEMO_EMAIL_RECIPIENT,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  MAIL_FROM: process.env.MAIL_FROM,
  OWNER_PASSCODE: process.env.OWNER_PASSCODE || 'yzr-demonstration-acces-proprietaire',
  SHOW_DEMO_CODE: (code) => console.log('Code de vérification de démonstration : ' + code),
  SITE_ADDRESS: process.env.SITE_ADDRESS,
  SITE_PHONE: process.env.SITE_PHONE,
  SITE_INSTAGRAM: process.env.SITE_INSTAGRAM,
  DB: openDatabase(new URL('demo.sqlite', store).pathname),
  LOCAL_ASSET: async (path) => Object.hasOwn(assets,path)
    ? { type: assets[path], bytes: await readFile(new URL('../public' + path, import.meta.url)) }
    : null
};

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};
const port = Number(option('--port', process.env.PORT || '3000'));
const host = option('--host', option('--hostname', '127.0.0.1'));
env.DEMO_ORIGINS = ['http://127.0.0.1:' + port, 'http://localhost:' + port];
const { CODESPACES, CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } = process.env;
if (CODESPACES === 'true' && /^[a-z0-9-]+$/.test(CODESPACE_NAME || '')
  && /^[a-z0-9.-]+$/.test(GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN || '')) {
  env.DEMO_ORIGINS.push('https://' + CODESPACE_NAME + '-' + port + '.' + GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN);
}
function requestEnvironment(req) {
  const browserOrigin = req.headers.origin;
  if (!/^http:\/\/(?:127\.0\.0\.1|localhost):\d{1,5}$/.test(browserOrigin || '')) return env;
  const authority = new URL(browserOrigin).host;
  if (authority !== req.headers.host && authority !== req.headers['x-forwarded-host']) return env;
  // A local preview relay can expose a different loopback port from the listener.
  return { ...env, DEMO_ORIGINS: [...env.DEMO_ORIGINS, browserOrigin] };
}

createServer(async (req, res) => {
  try {
    const origin = env.DEMO_ORIGINS[0];
    const headers = new Headers(req.headers);
    headers.set('x-local-peer', req.socket.remoteAddress || 'unknown');
    const chunks = [];
    let length = 0;
    if (!['GET','HEAD'].includes(req.method)) {
      for await (const chunk of req) {
        length += chunk.length;
        if (length > 64_000) { res.writeHead(413).end(); return; }
        chunks.push(chunk);
      }
    }
    const request = new Request(new URL(req.url, origin), {
      method: req.method, headers, ...(chunks.length ? { body: Buffer.concat(chunks) } : {})
    });
    const response = await worker.fetch(request, requestEnvironment(req));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(400).end('Requête invalide');
  }
}).listen(port, host, () => {
  console.log('Aperçu YZR sur http://' + host + ':' + port);
  console.log('Code d’accès de démonstration : ' + env.OWNER_PASSCODE);
  if (env.DEMO_EMAIL_RECIPIENT && (!env.RESEND_API_KEY || !env.MAIL_FROM)) {
    console.warn('Courriels de démonstration simulés. Configurez RESEND_API_KEY et MAIL_FROM dans .env.');
  }
});
