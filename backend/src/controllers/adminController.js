import { findAllUsers } from "../models/userModel.js";

export async function getAllUsers(req, res) {
  const users = await findAllUsers();
  res.json({ users });
}
