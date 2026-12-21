import { apiRequest } from "./client";

export function getDocuments() {
  return apiRequest("/documents", { method: "GET" });
}

export function uploadDocument(formData) {
  return apiRequest("/documents", {
    method: "POST",
    body: formData,
  });
}

export function deleteDocument(id) {
  return apiRequest(`/documents/${id}`, { method: "DELETE" });
}
