const http = require("http");

const app = http.createServer((req, res) => {
  res.write("<h1>Welcome to Node.js</h1>");
  function add(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }
  res.end();
});

const PORT = 3000;
const HOST = "127.0.0.1";
app.listen(PORT, HOST, () => {
  console.log(`Server is Running on http://${HOST}:${PORT}`);
});

module.exports = { add, subtract };
