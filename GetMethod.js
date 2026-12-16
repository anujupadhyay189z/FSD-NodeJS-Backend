const http = require("http");

function createServer() {
  return http.createServer((req, res) => {
    if (req.method !== "GET") {
      res.writeHead(405, {
        Allow: "GET",
        "Content-Type": "application/json",
      });
      res.end(JSON.stringify({ error: "Method Not Allowed" }));
      return;
    }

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
