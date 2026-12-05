import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  normalizeRole,
  validateLogin,
  validateRegister,
} from "../utils/validator.js";
import {
  COOKIE_NAME,
  clearCookieOptions,
  cookieOptions,
  signToken,
} from "../utils/token.js";
import { createUser, findByEmail, findById } from "../models/userModel.js";

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const rawName = req.body.name ?? req.body.fullName;
  const name = rawName.trim();
  const email = req.body.email.trim().toLowerCase();
  const role = normalizeRole(req.body.role) ?? "customer";

  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(name, email, passwordHash, role);

  res.status(201).json({
    message: "Registered successfully",
    user,
  });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const requestedRole = normalizeRole(req.body.role);

  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  if (requestedRole && user.role !== requestedRole) {
    throw new AppError("Account role does not match selected sign-in role", 403);
  }

  const token = signToken(user.id, user.role);
  res.cookie(COOKIE_NAME, token, cookieOptions);

  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

export async function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export async function getMe(req, res) {
  const user = await findById(req.user.id);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  res.json({ user });
}
