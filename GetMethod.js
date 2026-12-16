const http = require("http");

function createServer() {
  return http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "My API is connected" }));
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}

module.exports = createServer;
