import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import info from '../api/info.js';

const publicRoot = fileURLToPath(new URL('../public/', import.meta.url));
const port = Number(process.env.DEMO_PORT || 3000);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  try {
    if (url.pathname === '/api/info' || url.pathname === '/api/info/') {
      const response = await info.fetch(new Request(url, { method: req.method }));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
      return;
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end();
      return;
    }

    const allowed = new Set(['/index.html', '/styles.css', '/app.js']);
    const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
    if (!allowed.has(pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo não encontrado.');
      return;
    }
    const body = await readFile(path.join(publicRoot, pathname));
    res.writeHead(200, { 'Content-Type': mime[path.extname(pathname)], 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (error) {
    console.error('Falha no servidor local:', error.message);
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ erro: 'Não foi possível atender à requisição.' }));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Cloud Lab local em http://localhost:${port}`);
  console.log('Este modo executa o handler real no computador. Nenhum recurso foi publicado na nuvem.');
});
