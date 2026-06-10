interface AvatarProps {
  src?: string;
  name: string;
  size?: "small" | "medium" | "large";
}

export default function Avatar({
  src,
  name,
  size = "medium",
}: AvatarProps) {
  const dimensions =
    size === "small" ? 28 : size === "large" ? 48 : 40;

  const fontSize =
    size === "small" ? 10 : size === "large" ? 16 : 14;

  const baseStyle: React.CSSProperties = {
    width: dimensions,
    height: dimensions,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid var(--color-white)",
    fontFamily: "var(--font-lexend)",
    overflow: "hidden",
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // IMAGE AVATAR
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        style={{
          ...baseStyle,
          objectFit: "cover",
        }}
      />
    );
  }

  // PLACEHOLDER
  return (
    <div
      style={{
        ...baseStyle,
        backgroundColor: "var(--color-bg-light)",
        color: "var(--color-primary)",
        fontWeight: 600,
        fontSize,
      }}
    >
      {initials}
    </div>
  );
}