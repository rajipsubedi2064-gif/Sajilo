import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import multer from "multer";
import { AppError } from "../utils/AppError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOADS_ROOT = path.resolve(__dirname, "../../uploads");
const PROFILES_DIR = path.join(UPLOADS_ROOT, "profiles");
const DOCUMENTS_DIR = path.join(UPLOADS_ROOT, "documents");

for (const dir of [UPLOADS_ROOT, PROFILES_DIR, DOCUMENTS_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

function sanitizeBaseName(originalName) {
  const ext = path.extname(originalName).toLowerCase();
  const base = path
    .basename(originalName, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `${Date.now()}-${Math.round(Math.random() * 1e6)}-${base || "file"}${ext}`;
}

function createDiskStorage(targetDir) {
  return multer.diskStorage({
    destination: (req, file, cb) => cb(null, targetDir),
    filename: (req, file, cb) => cb(null, sanitizeBaseName(file.originalname)),
  });
}

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const DOCUMENT_MIME_TYPES = new Set([
  ...IMAGE_MIME_TYPES,
  "application/pdf",
]);

const profileUpload = multer({
  storage: createDiskStorage(PROFILES_DIR),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!IMAGE_MIME_TYPES.has(file.mimetype)) {
      return cb(
        new AppError(
          "Only JPG, PNG, and WEBP images are allowed for profile pictures",
          400,
        ),
      );
    }
    cb(null, true);
  },
});

const documentUpload = multer({
  storage: createDiskStorage(DOCUMENTS_DIR),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!DOCUMENT_MIME_TYPES.has(file.mimetype)) {
      return cb(
        new AppError(
          "Only JPG, PNG, WEBP, and PDF files are allowed for uploads",
          400,
        ),
      );
    }
    cb(null, true);
  },
});

export function uploadProfilePicture(req, res, next) {
  profileUpload.single("profile_picture")(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      return next(new AppError("Profile picture must be 5 MB or smaller", 400));
    }
    return next(err);
  });
}

export function uploadDocumentFile(req, res, next) {
  documentUpload.single("file")(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      return next(new AppError("Uploaded file must be 10 MB or smaller", 400));
    }
    return next(err);
  });
}

export function toPublicUploadPath(folder, filename) {
  return `/uploads/${folder}/${filename}`;
}
