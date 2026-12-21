import { Router } from "express";
import {
  deleteDocumentHandler,
  getDocuments,
  uploadDocumentHandler,
} from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadDocumentFile } from "../middleware/uploadMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getDocuments);
router.post("/", uploadDocumentFile, uploadDocumentHandler);
router.delete("/:id", deleteDocumentHandler);

export default router;
