const http = require('http');

const server = http.createServer((req, res) => {
  const totalSeconds = Math.floor(Date.now() / 1000);
  const secondsToday = totalSeconds % 86400;

  const hours = Math.floor(secondsToday / 3600);
  const minutes = Math.floor((secondsToday % 3600) / 60);
  const seconds = secondsToday % 60;

  // Convert current UTC seconds (0-59) into an 8-bit binary string like "00110101"
  const binary8Bit = seconds.toString(2).padStart(8, '0');

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ value: binary8Bit }));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Running on port ${PORT}`));
