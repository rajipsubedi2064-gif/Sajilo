const ROLE_LABELS = {
  customer: "Customer",
  provider: "Service Provider",
  admin: "Administrator",
};

export function getRoleLabel(role) {
  if (!role || typeof role !== "string") {
    return "Unknown";
  }
  return ROLE_LABELS[role.toLowerCase()] || role;
}

export function formatDateTime(value) {
  if (!value) {
    return "N/A";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }
  return date.toLocaleString();
}
