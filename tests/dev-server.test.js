import { test, after } from "node:test";
import assert from "node:assert/strict";
import { request } from "node:http";
import { fileURLToPath } from "node:url";
import { createServer } from "../scripts/dev-server.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const server = createServer({ root });

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

after(() => new Promise((resolve) => server.close(resolve)));

// Use a raw path: fetch() normalizes "%2e%2e" before sending it, which would
// hide path traversal attempts from the server.
function get(path, method = "GET") {
  return new Promise((resolve, reject) => {
    const req = request({ host: "127.0.0.1", port, path, method }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("serves index.html at the root", async () => {
  const response = await get("/");
  assert.equal(response.status, 200);
  assert.match(response.headers["content-type"], /text\/html/);
  assert.match(response.body, /TechCell/);
});

test("serves assets with the right content type", async () => {
  const css = await get("/assets/css/styles.css");
  assert.equal(css.status, 200);
  assert.match(css.headers["content-type"], /text\/css/);

  const js = await get("/assets/js/main.js");
  assert.equal(js.status, 200);
  assert.match(js.headers["content-type"], /javascript/);
});

test("returns 404 for missing files", async () => {
  const response = await get("/nao-existe.html");
  assert.equal(response.status, 404);
});

test("blocks path traversal outside the project root", async () => {
  const response = await get("/%2e%2e/package.json");
  assert.equal(response.status, 403);
  assert.doesNotMatch(response.body, /dev-server/);
});

test("HEAD returns headers without a body", async () => {
  const response = await get("/index.html", "HEAD");
  assert.equal(response.status, 200);
  assert.equal(response.body, "");
});

test("serves the glass page", async () => {
  const response = await get("/troca-de-vidro.html");
  assert.equal(response.status, 200);
  assert.match(response.body, /Troca de vidro em Barcarena/);
});
