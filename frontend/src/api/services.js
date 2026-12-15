import { apiRequest } from "./client";

export function getServices({ search = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (category.trim() && category !== "all") params.set("category", category.trim());
  const query = params.toString();
  return apiRequest(`/services${query ? `?${query}` : ""}`, {
    method: "GET",
  });
}

export function getServiceById(id) {
  return apiRequest(`/services/${id}`, {
    method: "GET",
  });
}

export function createService(payload) {
  return apiRequest("/services", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateService(id, payload) {
  return apiRequest(`/services/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteService(id) {
  return apiRequest(`/services/${id}`, {
    method: "DELETE",
  });
}
