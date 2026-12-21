import { AppError } from "../utils/AppError.js";
import {
  createBooking,
  deleteBooking,
  findAllBookings,
  findBookingById,
  updateBooking,
} from "../models/bookingModel.js";

const VALID_STATUSES = new Set([
  "requested",
  "accepted",
  "in_progress",
  "done",
  "cancelled",
]);

function validateBookingPayload(body, existingStatus = "requested") {
  const title = body.title?.trim();
  const category = body.category?.trim() || "Plumbing";
  const description = body.description?.trim();
  const ward = body.ward?.trim() || "Ward 10 · New Baneshwor";
  const preferredVisit =
    body.preferredVisit?.trim() ||
    body.preferred_visit?.trim() ||
    "Tue, 6 Oct · 10 AM–12 PM";
  const budget = body.budget?.trim() || "Rs 1,000–2,000";
  const rawStatus = body.status?.trim() || existingStatus;
  const status = VALID_STATUSES.has(rawStatus) ? rawStatus : existingStatus;

  if (!title || title.length < 3) {
    throw new AppError("Job title must be at least 3 characters", 400);
  }
  if (!description || description.length < 10) {
    throw new AppError("Description must be at least 10 characters", 400);
  }

  return { title, category, description, ward, preferredVisit, budget, status };
}

export async function getBookings(req, res) {
  const bookings = await findAllBookings({
    userId: req.userId,
    isAdmin: req.userRole === "admin",
  });
  res.json({ bookings });
}

export async function getBookingById(req, res) {
  const booking = await findBookingById(req.params.id);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }
  if (booking.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not have access to this booking", 403);
  }
  res.json({ booking });
}

export async function createBookingHandler(req, res) {
  const data = validateBookingPayload(req.body);
  const serviceId = req.body.serviceId ? Number(req.body.serviceId) : null;
  const booking = await createBooking({
    userId: req.userId,
    serviceId,
    ...data,
  });
  res.status(201).json({
    message: "Booking request created successfully",
    booking,
  });
}

export async function updateBookingHandler(req, res) {
  const existing = await findBookingById(req.params.id);
  if (!existing) {
    throw new AppError("Booking not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this booking", 403);
  }

  const data = validateBookingPayload(req.body, existing.status);
  const booking = await updateBooking(req.params.id, data);
  res.json({
    message: "Booking updated successfully",
    booking,
  });
}

export async function deleteBookingHandler(req, res) {
  const existing = await findBookingById(req.params.id);
  if (!existing) {
    throw new AppError("Booking not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this booking", 403);
  }

  await deleteBooking(req.params.id);
  res.json({ message: "Booking deleted successfully" });
}
