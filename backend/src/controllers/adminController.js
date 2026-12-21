import { AppError } from "../utils/AppError.js";
import {
  deleteUserById,
  findAllUsers,
  findById,
  updateUserRole,
} from "../models/userModel.js";

const ALLOWED_ROLES = new Set(["customer", "provider", "admin"]);

export async function getAllUsers(req, res) {
  const users = await findAllUsers();
  res.json({ users });
}

export async function updateUserRoleHandler(req, res) {
  const role = req.body.role?.trim().toLowerCase();
  if (!ALLOWED_ROLES.has(role)) {
    throw new AppError("Role must be customer, provider, or admin", 400);
  }

  const existing = await findById(req.params.id);
  if (!existing) {
    throw new AppError("User not found", 404);
  }

  const user = await updateUserRole(req.params.id, role);
  res.json({ message: "User role updated successfully", user });
}

export async function deleteUserHandler(req, res) {
  if (Number(req.params.id) === req.userId) {
    throw new AppError("Admins cannot delete their own account", 400);
  }

  const deleted = await deleteUserById(req.params.id);
  if (!deleted) {
    throw new AppError("User not found", 404);
  }

  res.json({ message: "User deleted successfully" });
}
