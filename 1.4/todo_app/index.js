const http = require('http');

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end();
}).listen(port, () => {
  console.log(`Server started in port ${port}`);
});

