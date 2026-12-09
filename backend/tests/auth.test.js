import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { Duplex, Readable } from "node:stream";

process.env.JWT_SECRET = "test-jwt-secret-for-sipalu-auth-suite";
process.env.NODE_ENV = "test";

const { default: pool } = await import("../src/config/db.js");
const { default: app } = await import("../src/app.js");

const users = [];
let nextId = 1;

pool.query = async (sql, params = []) => {
  const normalized = sql.replace(/\s+/g, " ").trim();

  if (normalized.startsWith("SELECT * FROM users WHERE email = $1")) {
    const row = users.find((u) => u.email === params[0]);
    return { rows: row ? [row] : [], rowCount: row ? 1 : 0 };
  }

  if (normalized.includes("FROM users WHERE id = $1")) {
    const row = users.find((u) => u.id === params[0]);
    if (!row) return { rows: [], rowCount: 0 };
    const { id, name, email, role, created_at } = row;
    return { rows: [{ id, name, email, role, created_at }], rowCount: 1 };
  }

  if (normalized.startsWith("INSERT INTO users")) {
    const [name, email, password_hash, role] = params;
    if (users.some((u) => u.email === email)) {
      const err = new Error("duplicate key");
      err.code = "23505";
      throw err;
    }
    const created = {
      id: nextId++,
      name,
      email,
      password_hash,
      role,
      created_at: new Date().toISOString(),
    };
    users.push(created);
    const { id, created_at } = created;
    return { rows: [{ id, name, email, role, created_at }], rowCount: 1 };
  }

  throw new Error(`Unexpected SQL in test stub: ${normalized}`);
};

/**
 * Dispatch an HTTP request directly through Express without opening a TCP port.
 */
function request(method, url, { body, headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const payload = body !== undefined ? JSON.stringify(body) : null;
    const socket = new Duplex({
      read() {},
      write(_chunk, _enc, cb) {
        cb();
      },
    });

    const req = Readable.from(payload !== null ? [Buffer.from(payload)] : []);
    req.method = method;
    req.url = url;
    req.socket = socket;
    req.connection = socket;
    req.headers = { ...headers };

    if (payload !== null) {
      req.headers["content-type"] = "application/json";
      req.headers["content-length"] = Buffer.byteLength(payload).toString();
    }

    const res = new http.ServerResponse(req);
    const chunks = [];
    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);

    res.assignSocket(socket);

    res.write = (chunk, encoding, cb) => {
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      }
      return origWrite(chunk, encoding, cb);
    };

    res.end = (chunk, encoding, cb) => {
      if (typeof chunk === "function") {
        return origEnd(chunk);
      }
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      }
      return origEnd(chunk, encoding, cb);
    };

    res.on("finish", () => {
      const rawBody = Buffer.concat(chunks).toString("utf8");
      let json = null;
      try {
        json = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        json = null;
      }
      resolve({
        status: res.statusCode,
        headers: res.getHeaders(),
        text: rawBody,
        json,
      });
    });

    res.on("error", reject);
    app.handle(req, res, reject);
  });
}

test.beforeEach(() => {
  users.length = 0;
  nextId = 1;
});

test("GET /api/health returns ok", async () => {
  const res = await request("GET", "/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.json.status, "ok");
});

test("POST /api/auth/register creates customer, provider, and admin accounts and blocks invalid roles", async () => {
  const res1 = await request("POST", "/api/auth/register", {
    body: {
      fullName: "Aarav Thapa",
      email: "Aarav@Example.com",
      password: "password123",
      role: "Find a service",
    },
  });
  assert.equal(res1.status, 201);
  assert.equal(res1.json.user.email, "aarav@example.com");
  assert.equal(res1.json.user.role, "customer");
  assert.equal(res1.json.user.password_hash, undefined);

  const res2 = await request("POST", "/api/auth/register", {
    body: {
      name: "Sita Gurung",
      email: "sita@example.com",
      password: "password123",
      role: "provider",
    },
  });
  assert.equal(res2.status, 201);
  assert.equal(res2.json.user.role, "provider");

  const dupRes = await request("POST", "/api/auth/register", {
    body: {
      name: "Duplicate",
      email: "aarav@example.com",
      password: "password123",
    },
  });
  assert.equal(dupRes.status, 409);

  const adminReg = await request("POST", "/api/auth/register", {
    body: {
      name: "Sipalu Admin",
      email: "admin@example.com",
      password: "password123",
      role: "admin",
    },
  });
  assert.equal(adminReg.status, 201);
  assert.equal(adminReg.json.user.role, "admin");

  const invalidRole = await request("POST", "/api/auth/register", {
    body: {
      name: "Bad Role",
      email: "badrole@example.com",
      password: "password123",
      role: "superuser",
    },
  });
  assert.equal(invalidRole.status, 400);
});

test("POST /api/auth/login enforces credentials and selected role, sets cookie, and GET /api/auth/me + logout work", async () => {
  await request("POST", "/api/auth/register", {
    body: {
      name: "Bikash Lama",
      email: "bikash@example.com",
      password: "secretpassword",
      role: "Offer a service",
    },
  });

  // Wrong password
  const badPass = await request("POST", "/api/auth/login", {
    body: {
      email: "bikash@example.com",
      password: "wrong",
      role: "provider",
    },
  });
  assert.equal(badPass.status, 401);

  // Wrong role tab selected
  const wrongRole = await request("POST", "/api/auth/login", {
    body: {
      email: "bikash@example.com",
      password: "secretpassword",
      role: "Admin",
    },
  });
  assert.equal(wrongRole.status, 403);

  // Valid login
  const loginRes = await request("POST", "/api/auth/login", {
    body: {
      email: "bikash@example.com",
      password: "secretpassword",
      role: "Offer a service",
    },
  });
  assert.equal(loginRes.status, 200);
  assert.equal(loginRes.json.user.role, "provider");

  const setCookie = loginRes.headers["set-cookie"];
  const cookieStr = Array.isArray(setCookie) ? setCookie[0] : setCookie;
  assert.ok(cookieStr && cookieStr.includes("token="));
  const cookieHeader = cookieStr.split(";")[0];

  // /api/auth/me with cookie
  const meRes = await request("GET", "/api/auth/me", {
    headers: { cookie: cookieHeader },
  });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.json.user.email, "bikash@example.com");

  // /api/auth/me without cookie
  const unauthRes = await request("GET", "/api/auth/me");
  assert.equal(unauthRes.status, 401);

  // /api/auth/logout clears cookie
  const logoutRes = await request("POST", "/api/auth/logout");
  assert.equal(logoutRes.status, 200);
  const clearHeader = Array.isArray(logoutRes.headers["set-cookie"])
    ? logoutRes.headers["set-cookie"][0]
    : logoutRes.headers["set-cookie"];
  assert.ok(clearHeader && clearHeader.includes("token=;"));
});

test("POST /api/auth/login allows seeded admin under Admin role", async () => {
  const bcrypt = (await import("bcryptjs")).default;
  const hash = await bcrypt.hash("adminpass123", 10);
  users.push({
    id: nextId++,
    name: "Sipalu Admin",
    email: "admin@sipalu.com",
    password_hash: hash,
    role: "admin",
    created_at: new Date().toISOString(),
  });

  const adminLogin = await request("POST", "/api/auth/login", {
    body: {
      email: "admin@sipalu.com",
      password: "adminpass123",
      role: "Admin",
    },
  });
  assert.equal(adminLogin.status, 200);
  assert.equal(adminLogin.json.user.role, "admin");
});
