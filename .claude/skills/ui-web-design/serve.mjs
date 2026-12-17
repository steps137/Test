/** Standalone skill viewer; validates only this subtree and serves its runtime on localhost. */
import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verify } from './verify.mjs';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const manifest = await verify(root);
const allowed = new Set(manifest.files.filter(file => /\.(html|css|js|woff2)$/.test(file.path)).map(file => '/' + file.path));
const types = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', woff2: 'font/woff2' };
const port = Number(process.env.PORT || 4180);
const server = createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }
    let name;
    try { name = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
    catch { response.writeHead(400).end(); return; }
    if (name === '/') name = '/examples/index.html';
    if (!allowed.has(name)) { response.writeHead(404).end('Not found'); return; }
    try {
        const full = resolve(root, '.' + name);
        if ((await realpath(full)).toLowerCase() !== full.toLowerCase()) throw Error('Physical runtime path differs');
        const bytes = await readFile(full);
        response.writeHead(200, { 'Content-Type': types[name.split('.').pop()], 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
        response.end(request.method === 'HEAD' ? undefined : bytes);
    } catch { response.writeHead(500).end('Unable to read skill resource'); }
}).on('error', error => { console.error(error.message); process.exitCode = 1; })
    .listen(port, '127.0.0.1', () => console.log(`ui-web-design ${manifest.candidateVersion} (${manifest.status}) -> http://127.0.0.1:${server.address().port}`));
