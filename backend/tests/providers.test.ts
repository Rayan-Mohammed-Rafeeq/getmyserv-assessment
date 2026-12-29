import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";
import type { Provider } from "../src/provider.js";

const server = createApp().listen(0, "127.0.0.1");
let baseUrl: string;

before(async () => {
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("GET /api/providers returns ten providers with distinct IDs and all required fields", async () => {
  const response = await fetch(`${baseUrl}/api/providers`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
  const { data }: { data: Provider[] } = await response.json();
  assert.equal(data.length, 10);
  assert.equal(new Set(data.map(({ id }) => id)).size, 10);

  for (const provider of data) {
    assert.ok(Number.isInteger(provider.id) && provider.id > 0);
    for (const field of ["name", "category", "city", "description"] as const) {
      assert.equal(typeof provider[field], "string");
      assert.ok(provider[field].trim());
    }
  }
});

test("an unknown endpoint returns a JSON 404", async () => {
  const response = await fetch(`${baseUrl}/api/missing`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), {
    error: { message: "Endpoint not found." },
  });
});

test("CORS authorizes the local frontend and omits headers for an unknown origin", async () => {
  const allowed = await fetch(`${baseUrl}/api/providers`, {
    headers: { Origin: "http://localhost:5173" },
  });
  assert.equal(
    allowed.headers.get("access-control-allow-origin"),
    "http://localhost:5173",
  );
  await allowed.arrayBuffer();

  const unknown = await fetch(`${baseUrl}/api/providers`, {
    headers: { Origin: "https://example.com" },
  });
  assert.equal(unknown.headers.get("access-control-allow-origin"), null);
  await unknown.arrayBuffer();
});
