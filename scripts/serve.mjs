import http from 'node:http';
import { readFile } from 'node:fs/promises';
const port = Number(process.env.PORT || 3000);
const html = await readFile(new URL('../dist/index.html', import.meta.url));
http.createServer((req, res) => {
  if (req.url === '/favicon.ico') { res.writeHead(204); return res.end(); }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(html);
}).listen(port, '0.0.0.0', () => console.log(`Devin demo on http://0.0.0.0:${port}`));
