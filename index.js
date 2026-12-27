const http = require('http');

const server = http.createServer((req, res) => {
  const now = new Date();
  const timeStr = [
    String(now.getUTCHours()).padStart(2, '0'),
    String(now.getUTCMinutes()).padStart(2, '0'),
    String(now.getUTCSeconds()).padStart(2, '0')
  ].join(':');

  // Convert each character into its ASCII code array for Build Logic
  const bytes = Array.from(timeStr).map(ch => ch.charCodeAt(0));

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(bytes));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Running on port ${PORT}`));
