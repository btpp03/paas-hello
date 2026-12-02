const http = require('http');
const port = parseInt(process.env.PORT || '3000', 10);
const srv = http.createServer((req, res) => {
  if (req.url === '/healthz' || req.url === '/health') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('ok');
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('paas-hello: ok\n');
});
srv.listen(port, '0.0.0.0', () => console.log('listening on ' + port));
