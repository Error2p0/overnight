import http from 'node:http'; import fs from 'node:fs'; const f = new URL('../dist/index.html', import.meta.url); const port = +(process.env.PORT ?? 8080);
http.createServer((_, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); fs.createReadStream(f).pipe(r); }).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
