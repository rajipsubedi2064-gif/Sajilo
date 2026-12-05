const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const REGISTER_ROLES = ["customer", "provider"];
export const LOGIN_ROLES = ["customer", "provider", "admin"];

const ROLE_ALIASES = {
  customer: "customer",
  "find a service": "customer",
  find_a_service: "customer",
  seeker: "customer",
  provider: "provider",
  "offer a service": "provider",
  offer_a_service: "provider",
  admin: "admin",
};

/**
 * Normalize role values from API callers or Sipalu UI tab labels.
 * Returns null when a non-empty role does not match a known role.
 */
export function normalizeRole(role) {
  if (role === undefined || role === null || role === "") {
    return undefined;
  }
  if (typeof role !== "string") {
    return null;
  }
  const key = role.trim().toLowerCase();
  return ROLE_ALIASES[key] ?? null;
}

export function validateRegister(body) {
  const rawName = body?.name ?? body?.fullName;
  const { email, password, role } = body ?? {};

  if (
    typeof rawName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }

  const trimmedName = rawName.trim();
  if (trimmedName.length < 2) {
    return "Name must be at least 2 characters";
  }
  if (trimmedName.length > 100) {
    return "Name must be at most 100 characters";
  }

  const trimmedEmail = email.trim();
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return "Email is not valid";
  }
  if (trimmedEmail.length > 255) {
    return "Email must be at most 255 characters";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }

  if (role !== undefined && role !== null && role !== "") {
    const normalized = normalizeRole(role);
    if (!normalized || !REGISTER_ROLES.includes(normalized)) {
      return "Role must be customer (Find a service) or provider (Offer a service)";
    }
  }

  return null;
}

export function validateLogin(body) {
  const { email, password, role } = body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }

  if (role !== undefined && role !== null && role !== "") {
    const normalized = normalizeRole(role);
    if (!normalized || !LOGIN_ROLES.includes(normalized)) {
      return "Role must be customer, provider, or admin";
    }
  }

  return null;
}
