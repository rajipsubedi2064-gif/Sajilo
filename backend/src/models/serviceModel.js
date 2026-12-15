import pool from "../config/db.js";

export async function createServicesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS services (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(150) NOT NULL,
      category VARCHAR(80) NOT NULL,
      description TEXT NOT NULL,
      price NUMERIC(10, 2) NOT NULL DEFAULT 0,
      location VARCHAR(120) NOT NULL DEFAULT 'Kathmandu',
      status VARCHAR(30) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'paused')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findAllServices({ search = "", category = "" } = {}) {
  const conditions = [];
  const params = [];

  if (search.trim()) {
    params.push(`%${search.trim()}%`);
    const idx = params.length;
    conditions.push(
      `(s.title ILIKE $${idx} OR s.description ILIKE $${idx} OR s.location ILIKE $${idx})`,
    );
  }

  if (category.trim() && category !== "all") {
    params.push(category.trim());
    conditions.push(`s.category = $${params.length}`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await pool.query(
    `SELECT s.*, u.name AS provider_name, u.email AS provider_email
     FROM services s
     JOIN users u ON s.user_id = u.id
     ${whereClause}
     ORDER BY s.created_at DESC`,
    params,
  );
  return result.rows;
}

export async function findServiceById(id) {
  const result = await pool.query(
    `SELECT s.*, u.name AS provider_name, u.email AS provider_email
     FROM services s
     JOIN users u ON s.user_id = u.id
     WHERE s.id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createService({
  userId,
  title,
  category,
  description,
  price,
  location,
  status = "active",
}) {
  const result = await pool.query(
    `INSERT INTO services (user_id, title, category, description, price, location, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [userId, title, category, description, price, location, status],
  );
  return result.rows[0];
}

export async function updateService(
  id,
  { title, category, description, price, location, status },
) {
  const result = await pool.query(
    `UPDATE services
     SET title = $1,
         category = $2,
         description = $3,
         price = $4,
         location = $5,
         status = $6,
         updated_at = NOW()
     WHERE id = $7
     RETURNING *`,
    [title, category, description, price, location, status, id],
  );
  return result.rows[0];
}

export async function deleteService(id) {
  const result = await pool.query(
    "DELETE FROM services WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rows[0];
}
