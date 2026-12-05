import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { initDb } from "../config/initDb.js";
import { createUser, findByEmail } from "../models/userModel.js";

const name = process.env.ADMIN_NAME || "Sipalu Admin";
const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || "";

if (!email || password.length < 8) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) in .env");
  process.exit(1);
}

try {
  await initDb();
  const existing = await findByEmail(email);
  if (existing) {
    console.log(`Admin account already exists for ${email} (role: ${existing.role})`);
  } else {
    const passwordHash = await bcrypt.hash(password, 10);
    const admin = await createUser(name, email, passwordHash, "admin");
    console.log("Admin user created:", admin);
  }
} finally {
  await pool.end();
}
