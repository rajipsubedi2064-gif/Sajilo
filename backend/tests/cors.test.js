import { describe, it, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import app from "../src/app.js";

const server = http.createServer(app);
let baseUrl;

async function ensureServer() {
  if (baseUrl) return baseUrl;
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
  return baseUrl;
}

after(() => {
  server.close();
});

describe("CORS middleware", () => {
  it("allows configured client origin with credentials on /api/health", async () => {
    const url = await ensureServer();
    const expectedOrigin = process.env.CLIENT_URL || "http://localhost:5173";

    const res = await fetch(`${url}/api/health`, {
      headers: { Origin: expectedOrigin },
    });

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("access-control-allow-origin"), expectedOrigin);
    assert.equal(res.headers.get("access-control-allow-credentials"), "true");
  });

  it("responds to OPTIONS preflight requests for /api/auth/login", async () => {
    const url = await ensureServer();
    const expectedOrigin = process.env.CLIENT_URL || "http://localhost:5173";

    const res = await fetch(`${url}/api/auth/login`, {
      method: "OPTIONS",
      headers: {
        Origin: expectedOrigin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
      },
    });

    assert.equal(res.status, 204);
    assert.equal(res.headers.get("access-control-allow-origin"), expectedOrigin);
    assert.equal(res.headers.get("access-control-allow-credentials"), "true");
  });
});
