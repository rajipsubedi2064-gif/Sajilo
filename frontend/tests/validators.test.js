import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateLogin, validateRegister } from "../src/utils/validators.js";

describe("validateLogin", () => {
  it("returns no errors for valid credentials", () => {
    const errors = validateLogin({
      email: "user@example.com",
      password: "Password123!",
    });
    assert.deepEqual(errors, {});
  });

  it("requires email and password", () => {
    const errors = validateLogin({ email: "   ", password: "" });
    assert.equal(errors.email, "Email is required");
    assert.equal(errors.password, "Password is required");
  });

  it("rejects malformed email addresses", () => {
    const errors = validateLogin({
      email: "not-an-email",
      password: "Password123!",
    });
    assert.equal(errors.email, "Enter a valid email address");
  });
});

describe("validateRegister", () => {
  it("returns no errors for valid registration input", () => {
    const errors = validateRegister({
      name: "Rajip Subedi",
      email: "rajip@example.com",
      password: "Password123!",
      acceptedTerms: true,
    });
    assert.deepEqual(errors, {});
  });

  it("enforces minimum name and password lengths", () => {
    const errors = validateRegister({
      name: "A",
      email: "rajip@example.com",
      password: "short",
      acceptedTerms: true,
    });
    assert.equal(errors.name, "Name must be at least 2 characters");
    assert.equal(errors.password, "Password must be at least 8 characters");
  });

  it("requires accepting terms and conditions", () => {
    const errors = validateRegister({
      name: "Rajip Subedi",
      email: "rajip@example.com",
      password: "Password123!",
      acceptedTerms: false,
    });
    assert.equal(
      errors.acceptedTerms,
      "You must agree to the Terms & Conditions",
    );
  });

  it("enforces maximum name and password lengths", () => {
    const errors = validateRegister({
      name: "a".repeat(101),
      email: "rajip@example.com",
      password: "p".repeat(73),
      acceptedTerms: true,
    });
    assert.equal(errors.name, "Name must be at most 100 characters");
    assert.equal(errors.password, "Password must be at most 72 characters");
  });
});
