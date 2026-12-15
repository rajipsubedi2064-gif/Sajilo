import { apiRequest } from "./client";

export function getAdminUsers() {
  return apiRequest("/admin/users", {
    method: "GET",
  });
}
