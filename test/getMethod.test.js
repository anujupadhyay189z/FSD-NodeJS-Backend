const assert = require("node:assert/strict");
const { test } = require("node:test");
const createServer = require("../GetMethod");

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

test("GET returns a valid JSON response", async (t) => {
  const response = await fetch(await startServer(t));

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /application\/json/);
  assert.deepEqual(await response.json(), { message: "My API is connected" });
});

test("non-GET requests return 405", async (t) => {
  const response = await fetch(await startServer(t), { method: "POST" });

  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
  assert.deepEqual(await response.json(), { error: "Method Not Allowed" });
});
