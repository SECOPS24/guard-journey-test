'use strict';
// Guard Journey Test - FUSE template. Add your routes inside handle(); keep /health and / as they are.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };

function handle(req, res, url) {
  // TODO: add API routes here, e.g. if (url === '/api/items') { ... return true; }
  return false;
}

http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end('{"status":"ok"}');
  }
  if (handle(req, res, url)) return;
  const rel = url === '/' ? 'index.html' : path.normalize(url).replace(/^(\.\.[/\\])+/, '');
  const file = path.join(PUBLIC, rel);
  if (file !== PUBLIC && !file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
}).listen(PORT, '0.0.0.0', () => console.log('listening on ' + PORT));
