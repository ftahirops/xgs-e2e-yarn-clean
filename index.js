const express = require('express');
const app = express();
const port = Number(process.env.PORT || 3000);
app.get('/', (_req, res) => res.send('xgs-e2e-clean-ok:' + (process.env.E2E_S10_RUNTIME || 'base')));
app.get('/healthz', (_req, res) => res.json({ ok: true }));
app.listen(port, process.env.HOST || '0.0.0.0', () => console.log('listening on ' + port));
