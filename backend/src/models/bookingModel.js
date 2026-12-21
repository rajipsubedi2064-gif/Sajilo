import pool from "../config/db.js";

export async function createBookingsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      service_id INTEGER REFERENCES services(id) ON DELETE SET NULL,
      title VARCHAR(150) NOT NULL,
      category VARCHAR(80) NOT NULL DEFAULT 'Plumbing',
      description TEXT NOT NULL,
      ward VARCHAR(120) NOT NULL DEFAULT 'Ward 10 · New Baneshwor',
      preferred_visit VARCHAR(120) NOT NULL DEFAULT 'Tue, 6 Oct · 10 AM–12 PM',
      budget VARCHAR(80) NOT NULL DEFAULT 'Rs 1,000–2,000',
      status VARCHAR(30) NOT NULL DEFAULT 'requested'
        CHECK (status IN ('requested', 'accepted', 'in_progress', 'done', 'cancelled')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findAllBookings({ userId, isAdmin } = {}) {
  if (isAdmin) {
    const result = await pool.query(
      `SELECT b.*, u.name AS customer_name, u.email AS customer_email
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       ORDER BY b.created_at DESC`,
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT b.*, u.name AS customer_name, u.email AS customer_email
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     WHERE b.user_id = $1
     ORDER BY b.created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function findBookingById(id) {
  const result = await pool.query(
    `SELECT b.*, u.name AS customer_name, u.email AS customer_email
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     WHERE b.id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createBooking({
  userId,
  serviceId = null,
  title,
  category,
  description,
  ward,
  preferredVisit,
  budget,
  status = "requested",
}) {
  const result = await pool.query(
    `INSERT INTO bookings (user_id, service_id, title, category, description, ward, preferred_visit, budget, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [
      userId,
      serviceId,
      title,
      category,
      description,
      ward,
      preferredVisit,
      budget,
      status,
    ],
  );
  return result.rows[0];
}

export async function updateBooking(
  id,
  { title, category, description, ward, preferredVisit, budget, status },
) {
  const result = await pool.query(
    `UPDATE bookings
     SET title = $1,
         category = $2,
         description = $3,
         ward = $4,
         preferred_visit = $5,
         budget = $6,
         status = $7,
         updated_at = NOW()
     WHERE id = $8
     RETURNING *`,
    [title, category, description, ward, preferredVisit, budget, status, id],
  );
  return result.rows[0];
}

export async function deleteBooking(id) {
  const result = await pool.query(
    "DELETE FROM bookings WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rows[0];
}
