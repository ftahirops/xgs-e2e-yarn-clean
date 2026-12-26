const http = require('node:http');
const port = Number(process.env.PORT || 3000);
http.createServer((req, res) => {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('xgs-e2e-clean-ok:' + (process.env.E2E_S10_RUNTIME || 'base'));
}).listen(port, process.env.HOST || '127.0.0.1', () => console.log('listening on ' + port));
