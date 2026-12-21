import { Router } from "express";
import {
  deleteUserHandler,
  getAllUsers,
  updateUserRoleHandler,
} from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, authorize("admin"));

router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRoleHandler);
router.delete("/users/:id", deleteUserHandler);

export default router;
