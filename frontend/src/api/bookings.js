import { apiRequest } from "./client";

export function getBookings() {
  return apiRequest("/bookings", { method: "GET" });
}

export function getBookingById(id) {
  return apiRequest(`/bookings/${id}`, { method: "GET" });
}

export function createBooking(payload) {
  return apiRequest("/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateBooking(id, payload) {
  return apiRequest(`/bookings/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteBooking(id) {
  return apiRequest(`/bookings/${id}`, { method: "DELETE" });
}
