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
import {
  createUser,
  findByEmail,
  findById,
  updateUserProfile,
} from "../models/userModel.js";
import { toPublicUploadPath } from "../middleware/uploadMiddleware.js";

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const rawName = req.body.name ?? req.body.fullName;
  const name = rawName.trim();
  const email = req.body.email.trim().toLowerCase();
  const role = normalizeRole(req.body.role) ?? "customer";

  if (role !== "admin" && !req.file) {
    throw new AppError("Profile picture is required", 400);
  }

  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }

  const profilePicture = req.file
    ? toPublicUploadPath("profiles", req.file.filename)
    : null;

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(name, email, passwordHash, role, profilePicture);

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
      profile_picture: user.profile_picture ?? null,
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

export async function updateProfile(req, res) {
  const name = req.body.name?.trim();
  if (name !== undefined && name.length < 2) {
    throw new AppError("Name must be at least 2 characters", 400);
  }

  const profilePicture = req.file
    ? toPublicUploadPath("profiles", req.file.filename)
    : undefined;

  if (!name && !profilePicture) {
    throw new AppError("Provide a name or profile picture to update", 400);
  }

  const user = await updateUserProfile(req.userId, { name, profilePicture });
  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.json({
    message: "Profile updated successfully",
    user,
  });
}
