const assert = require("node:assert/strict");
const { test } = require("node:test");
const createServer = require("../httpServer");

async function startServer(t) {
  const server = createServer();

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  t.after(
    () =>
      new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  );

  return `http://127.0.0.1:${server.address().port}`;
}

test("GET / returns the laptop payload as JSON", async (t) => {
  const response = await fetch(await startServer(t));

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /application\/json/);
  assert.deepEqual(await response.json(), { id: 1, name: "laptop" });
});

test("unknown paths return a JSON 404", async (t) => {
  const response = await fetch(`${await startServer(t)}/missing`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Not Found" });
});

test("unsupported methods return 405 and advertise GET", async (t) => {
  const response = await fetch(await startServer(t), { method: "POST" });

  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
  assert.deepEqual(await response.json(), { error: "Method Not Allowed" });
});
