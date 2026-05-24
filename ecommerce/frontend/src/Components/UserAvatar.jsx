import { getUserInitials, hasProfileImage } from "../utils/userAvatar";

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-32 h-32 text-4xl",
};

/**
 * Shows profile photo or initials (first + last name letters) when no upload.
 */
export default function UserAvatar({
  name,
  image,
  size = "md",
  className = "",
  rounded = "rounded-full",
}) {
  const sizeClass = sizeClasses[size] || sizeClasses.md;
  const showImage = hasProfileImage(image);

  if (showImage) {
    return (
      <img
        src={image}
        alt={name ? `${name} profile` : "Profile"}
        className={`${sizeClass} ${rounded} object-cover shrink-0 ${className}`}
      />
    );
  }

  const initials = getUserInitials(name);

  return (
    <div
      className={`${sizeClass} ${rounded} shrink-0 flex items-center justify-center font-semibold tracking-wide bg-brand text-cream select-none ${className}`}
      aria-hidden={!name}
      title={name || undefined}
    >
      {initials}
    </div>
  );
}
