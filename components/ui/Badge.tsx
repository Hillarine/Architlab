
interface BadgeProps {
  label: string;
  bgColor: string;
  textColor: string;
}

const styles = {
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "2px 8px",
    borderRadius: "2px",
    fontFamily: "var(--font-lexend)",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "-0.5px",
    whiteSpace: "nowrap",
  } as const,
};

export default function Badge({ label, bgColor, textColor }: BadgeProps) {
  return (
    <span
      style={{ ...styles.badge, backgroundColor: bgColor, color: textColor }}
    >
      {label}
    </span>
  );
}