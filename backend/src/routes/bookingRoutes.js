import { Router } from "express";
import {
  createBookingHandler,
  deleteBookingHandler,
  getBookingById,
  getBookings,
  updateBookingHandler,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getBookings);
router.get("/:id", getBookingById);
router.post("/", createBookingHandler);
router.put("/:id", updateBookingHandler);
router.delete("/:id", deleteBookingHandler);

export default router;
