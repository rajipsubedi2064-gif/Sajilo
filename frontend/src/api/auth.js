import { apiRequest } from "./client";

export function registerUser(payload) {
  const body =
    payload instanceof FormData ? payload : JSON.stringify(payload);
  return apiRequest("/auth/register", {
    method: "POST",
    body,
  });
}

export function loginUser(payload) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function logoutUser() {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
}

export function getCurrentUser() {
  return apiRequest("/auth/me", {
    method: "GET",
  });
}

export function updateProfile(payload) {
  const body =
    payload instanceof FormData ? payload : JSON.stringify(payload);
  return apiRequest("/auth/profile", {
    method: "PUT",
    body,
  });
}
