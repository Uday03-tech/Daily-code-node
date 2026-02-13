const http = require("http");
const app = http.createServer((req, res) => {
  res.write("<h1>Welcome to the Server Side</h1>");

  for (let i = 0; i <= 500; i++) {
    res.write(
      `<div style="height:${i};width:${i};padding:10px;margin:10px;background-color:red;display:inline-block"></div>`,
    );
  }
  res.end();
});

const PORT = 3000;
const HOST = "127.0.0.1";
app.listen(PORT, HOST, () => {
  console.log(`Server is Running on http://${HOST}:${PORT}`);
});
