const http = require('http');

const server = http.createServer((req, res) => {
  const now = new Date();
  const hours = String(now.getUTCHours()).padStart(2, '0');
  const minutes = String(now.getUTCMinutes()).padStart(2, '0');
  const seconds = String(now.getUTCSeconds()).padStart(2, '0');

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`${hours}:${minutes}:${seconds}`);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
