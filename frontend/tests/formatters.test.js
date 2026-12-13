import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatDateTime, getRoleLabel } from "../src/utils/formatters.js";

describe("getRoleLabel", () => {
  it("maps known roles to human-readable labels", () => {
    assert.equal(getRoleLabel("customer"), "Customer");
    assert.equal(getRoleLabel("provider"), "Service Provider");
    assert.equal(getRoleLabel("admin"), "Administrator");
  });

  it("handles uppercase role names", () => {
    assert.equal(getRoleLabel("ADMIN"), "Administrator");
  });

  it("returns Unknown for missing or invalid roles", () => {
    assert.equal(getRoleLabel(""), "Unknown");
    assert.equal(getRoleLabel(null), "Unknown");
    assert.equal(getRoleLabel(undefined), "Unknown");
  });

  it("returns the raw role if unrecognized", () => {
    assert.equal(getRoleLabel("moderator"), "moderator");
  });
});

describe("formatDateTime", () => {
  it("formats a valid ISO timestamp", () => {
    const result = formatDateTime("2026-12-13T10:30:00.000Z");
    assert.equal(typeof result, "string");
    assert.notEqual(result, "N/A");
  });

  it("returns N/A for missing or invalid timestamps", () => {
    assert.equal(formatDateTime(""), "N/A");
    assert.equal(formatDateTime(null), "N/A");
    assert.equal(formatDateTime("not-a-date"), "N/A");
  });
});
