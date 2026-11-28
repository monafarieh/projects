const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, 'public');
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml', '.tsv':'text/tab-separated-values; charset=utf-8' };
http.createServer((req,res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400); return res.end('Bad request'); }
  let file = path.resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); } catch {}
  fs.readFile(file, (err,data) => { if (err) { res.writeHead(404); return res.end('Not found'); } res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}); res.end(data); });
}).listen(5173,'127.0.0.1',() => console.log('Projects: http://127.0.0.1:5173'));
