// PS C:\Users\anuju\OneDrive\Desktop\NodeJS_Backend> node "c:\Users\anuju\
// OneDrive\Desktop\NodeJS_Backend\httpServer.js" Server running on port 3000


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

    const pathname = new URL(req.url, "http://localhost").pathname;

    if (pathname !== "/") {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Not Found" }));
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });

    const data = {
      id: 1,
      name: "laptop",
    };

    res.end(JSON.stringify(data));
  });
}

if (require.main === module) {
  const server = createServer();
  const port = Number(process.env.PORT || 3000);

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError("PORT must be an integer between 0 and 65535");
  }

  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = createServer;
// http://localhost:PORT
// this is structure of link 
// ab app port no me kuch bhi dal sakte hai`