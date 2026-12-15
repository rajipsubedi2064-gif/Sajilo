import { Router } from "express";
import {
  createServiceHandler,
  deleteServiceHandler,
  getServiceById,
  getServices,
  updateServiceHandler,
} from "../controllers/serviceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", createServiceHandler);
router.put("/:id", updateServiceHandler);
router.delete("/:id", deleteServiceHandler);

export default router;
