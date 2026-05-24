/** First letter of first name + first letter of last name (e.g. "John Doe" → "JD") */
export function getUserInitials(name) {
  if (!name || typeof name !== "string") return "?";

  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";

  if (parts.length === 1) {
    const word = parts[0];
    return `${word[0] || ""}${word[1] || ""}`.toUpperCase().slice(0, 2) || "?";
  }

  const firstInitial = parts[0][0] || "";
  const lastInitial = parts[parts.length - 1][0] || "";
  return `${firstInitial}${lastInitial}`.toUpperCase() || "?";
}

/** True when the user uploaded a real profile photo (not schema default) */
export function hasProfileImage(image) {
  if (!image || typeof image !== "string") return false;

  const value = image.trim().toLowerCase();
  if (!value) return false;

  const defaults = ["default.jpg", "default-admin.jpg", "default.png"];
  if (defaults.includes(value)) return false;
  if (value.endsWith("/default.jpg") || value.endsWith("/default-admin.jpg")) {
    return false;
  }
  if (value.includes("placeholder")) return false;

  return true;
}
