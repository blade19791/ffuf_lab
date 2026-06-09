const express = require('express');
const app = express();
const PORT = 3000;

const vhostMiddleware = require('./middleware/vhost');
const headersMiddleware = require('./middleware/headers');
const soft404Middleware = require('./middleware/soft404');
const routes = require('./routes');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(vhostMiddleware);
app.use(headersMiddleware);

app.use('/', routes);

app.use(soft404Middleware);

app.listen(PORT, '127.0.0.1', () => {
  console.log(`[+] FFUF practice lab server listening on http://127.0.0.1:${PORT}`);
});
