const http = require("http");

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;

  if (req.method !== "GET") {
    res.writeHead(405, { Allow: "GET", "Content-Type": "text/plain" });
    res.end("Method Not Allowed");
  } else if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.write("Welcome Home");
    res.end();
  } else if (pathname === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.write("About Page");
    res.end();
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.write("Page Not Found");
    res.end();
  }
});

server.listen(8000);

console.log("Server started on port 8000");
