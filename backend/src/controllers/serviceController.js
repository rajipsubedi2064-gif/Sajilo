import { AppError } from "../utils/AppError.js";
import {
  createService,
  deleteService,
  findAllServices,
  findServiceById,
  updateService,
} from "../models/serviceModel.js";

function validateServicePayload(body) {
  const title = body.title?.trim();
  const category = body.category?.trim();
  const description = body.description?.trim();
  const location = body.location?.trim() || "Kathmandu";
  const price = Number(body.price);
  const status = body.status === "paused" ? "paused" : "active";

  if (!title || title.length < 3) {
    throw new AppError("Service title must be at least 3 characters", 400);
  }
  if (!category) {
    throw new AppError("Service category is required", 400);
  }
  if (!description || description.length < 10) {
    throw new AppError("Description must be at least 10 characters", 400);
  }
  if (Number.isNaN(price) || price < 0) {
    throw new AppError("Price must be a valid non-negative number", 400);
  }

  return { title, category, description, price, location, status };
}

export async function getServices(req, res) {
  const { search = "", category = "" } = req.query;
  const services = await findAllServices({ search, category });
  res.json({ services });
}

export async function getServiceById(req, res) {
  const service = await findServiceById(req.params.id);
  if (!service) {
    throw new AppError("Service not found", 404);
  }
  res.json({ service });
}

export async function createServiceHandler(req, res) {
  const data = validateServicePayload(req.body);
  const service = await createService({
    userId: req.userId,
    ...data,
  });
  res.status(201).json({
    message: "Service created successfully",
    service,
  });
}

export async function updateServiceHandler(req, res) {
  const existing = await findServiceById(req.params.id);
  if (!existing) {
    throw new AppError("Service not found", 404);
  }

  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this service", 403);
  }

  const data = validateServicePayload(req.body);
  const service = await updateService(req.params.id, data);
  res.json({
    message: "Service updated successfully",
    service,
  });
}

export async function deleteServiceHandler(req, res) {
  const existing = await findServiceById(req.params.id);
  if (!existing) {
    throw new AppError("Service not found", 404);
  }

  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this service", 403);
  }

  await deleteService(req.params.id);
  res.json({ message: "Service deleted successfully" });
}
