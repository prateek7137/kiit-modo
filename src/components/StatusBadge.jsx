const STYLES = {
  OPEN: { bg: "#fef3c7", color: "#92400e" },
  IN_PROGRESS: { bg: "#dbeafe", color: "#1e40af" },
  RESOLVED: { bg: "#d1fae5", color: "#065f46" },
  ESCALATED: { bg: "#fee2e2", color: "#991b1b" },
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || STYLES.OPEN;
  return (
    <span
      style={{
        background: style.bg,
        color: style.color,
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
      }}
    >
      {status.replace("_", " ")}
    </span>
  );
}
