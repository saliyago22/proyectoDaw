const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const resolveImage = (path?: string) =>
  path ? `${API_URL}${path}` : "/images/default.jpg";

export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function isAdmin() {
  const user = getCurrentUser();
  return user?.role === "admin";
}
