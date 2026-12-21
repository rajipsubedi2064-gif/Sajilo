const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
export const SERVER_ORIGIN = API_URL.replace(/\/api\/?$/, "");

export function getUploadUrl(filePath) {
  if (!filePath) return null;
  if (/^https?:\/\//i.test(filePath)) return filePath;
  return `${SERVER_ORIGIN}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
}

export async function apiRequest(endpoint, options = {}) {
  const { headers, body, ...rest } = options;
  const isFormData = body instanceof FormData;

  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      credentials: "include",
      headers: isFormData
        ? { ...headers }
        : {
            "Content-Type": "application/json",
            ...headers,
          },
      body,
      ...rest,
    });
  } catch {
    const error = new Error(
      "Unable to reach the server. Please make sure the backend is running.",
    );
    error.status = 0;
    throw error;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.message || data.error || "Something went wrong";
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
