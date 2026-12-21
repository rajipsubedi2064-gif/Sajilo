import fs from "node:fs/promises";
import path from "node:path";
import { AppError } from "../utils/AppError.js";
import {
  UPLOADS_ROOT,
  toPublicUploadPath,
} from "../middleware/uploadMiddleware.js";
import {
  createDocument,
  deleteDocument,
  findAllDocuments,
  findDocumentById,
} from "../models/documentModel.js";

export async function getDocuments(req, res) {
  const documents = await findAllDocuments({
    userId: req.userId,
    isAdmin: req.userRole === "admin",
  });
  res.json({ documents });
}

export async function uploadDocumentHandler(req, res) {
  if (!req.file) {
    throw new AppError("Please attach a file (JPG, PNG, WEBP, or PDF)", 400);
  }

  const title = req.body.title?.trim() || req.file.originalname;
  const category = req.body.category?.trim() || "job_photo";

  const doc = await createDocument({
    userId: req.userId,
    title,
    category,
    fileName: req.file.originalname,
    filePath: toPublicUploadPath("documents", req.file.filename),
    mimeType: req.file.mimetype,
    fileSize: req.file.size,
  });

  res.status(201).json({
    message: "File uploaded successfully",
    document: doc,
  });
}

export async function deleteDocumentHandler(req, res) {
  const existing = await findDocumentById(req.params.id);
  if (!existing) {
    throw new AppError("Document not found", 404);
  }

  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this document", 403);
  }

  await deleteDocument(req.params.id);

  if (existing.file_path?.startsWith("/uploads/")) {
    const relativePath = existing.file_path.replace(/^\/uploads\//, "");
    const diskPath = path.join(UPLOADS_ROOT, relativePath);
    await fs.unlink(diskPath).catch(() => {});
  }

  res.json({ message: "Document deleted successfully" });
}
