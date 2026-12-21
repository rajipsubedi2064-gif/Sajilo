import pool from "../config/db.js";

export async function createDocumentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS documents (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(150) NOT NULL,
      category VARCHAR(80) NOT NULL DEFAULT 'job_photo',
      file_name VARCHAR(255) NOT NULL,
      file_path TEXT NOT NULL,
      mime_type VARCHAR(100) NOT NULL,
      file_size INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findAllDocuments({ userId, isAdmin } = {}) {
  if (isAdmin) {
    const result = await pool.query(
      `SELECT d.*, u.name AS owner_name, u.email AS owner_email
       FROM documents d
       JOIN users u ON d.user_id = u.id
       ORDER BY d.created_at DESC`,
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT d.*, u.name AS owner_name, u.email AS owner_email
     FROM documents d
     JOIN users u ON d.user_id = u.id
     WHERE d.user_id = $1
     ORDER BY d.created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function findDocumentById(id) {
  const result = await pool.query("SELECT * FROM documents WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
}

export async function createDocument({
  userId,
  title,
  category = "job_photo",
  fileName,
  filePath,
  mimeType,
  fileSize,
}) {
  const result = await pool.query(
    `INSERT INTO documents (user_id, title, category, file_name, file_path, mime_type, file_size)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [userId, title, category, fileName, filePath, mimeType, fileSize],
  );
  return result.rows[0];
}

export async function deleteDocument(id) {
  const result = await pool.query(
    "DELETE FROM documents WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
}
