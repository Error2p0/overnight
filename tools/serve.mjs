// Jednoduchý miestny server pre hotovú stránku.
import http from 'node:http'; import fs from 'node:fs'; const f = new URL('../dist/index.html', import.meta.url), port = +(process.env.PORT ?? 4180);
http.createServer((q, r) => { if (q.url.split(/[?#]/)[0] !== '/') { r.writeHead(404).end(); return; } r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(fs.readFileSync(f)); }).listen(port, '127.0.0.1', () => console.log(`Otvorte http://localhost:${port}`));
