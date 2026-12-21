import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createServicesTable } from "../models/serviceModel.js";
import { createBookingsTable } from "../models/bookingModel.js";
import { createDocumentsTable } from "../models/documentModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createServicesTable();
  await createBookingsTable();
  await createDocumentsTable();
}
