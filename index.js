const http = require('http');

const server = http.createServer((req, res) => {
  const totalSeconds = Math.floor(Date.now() / 1000);
  const secondsToday = totalSeconds % 86400;

  const hours = Math.floor(secondsToday / 3600);
  const minutes = Math.floor((secondsToday % 3600) / 60);
  const seconds = secondsToday % 60;

  const pad = (n) => (n < 10 ? '0' + n : '' + n);
  const timeStr = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ value: timeStr }));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Running on port ${PORT}`));
