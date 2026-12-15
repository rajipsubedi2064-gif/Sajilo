import { Router } from "express";
import { getAllUsers } from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/users", protect, authorize("admin"), getAllUsers);

export default router;
