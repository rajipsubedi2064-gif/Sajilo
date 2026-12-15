import test from "node:test";
import assert from "node:assert/strict";
import { authorize } from "../src/middleware/authMiddleware.js";

test("authorize allows matching role", () => {
  const middleware = authorize("admin");
  let called = false;
  middleware({ userRole: "admin" }, {}, () => {
    called = true;
  });
  assert.equal(called, true);
});

test("authorize throws 403 for disallowed role", () => {
  const middleware = authorize("admin");
  assert.throws(
    () => middleware({ userRole: "customer" }, {}, () => {}),
    (err) => err.statusCode === 403,
  );
});
