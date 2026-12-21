import { apiRequest } from "./client";

export function getAdminUsers() {
  return apiRequest("/admin/users", { method: "GET" });
}

export function updateUserRole(id, role) {
  return apiRequest(`/admin/users/${id}/role`, {
    method: "PUT",
    body: JSON.stringify({ role }),
  });
}

export function deleteAdminUser(id) {
  return apiRequest(`/admin/users/${id}`, { method: "DELETE" });
}
