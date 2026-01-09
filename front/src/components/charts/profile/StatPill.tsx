type StatPillProps = {
  label: string;
  value: number;
  active?: boolean;
};

const StatPill = ({ label, value, active }: StatPillProps) => {
  return (
    <div
      style={{
        padding: "8px 16px",
        borderRadius: 999,
        border: active ? "2px solid #2d6bff" : "1px solid #ddd",
        background: active ? "#f4f7ff" : "#fafafa",
        fontWeight: 500,
        fontSize: 14,
        display: "flex",
        gap: 6,
        alignItems: "center",
      }}
    >
      <strong>{label}</strong>
      <span style={{ color: "#666" }}>{value}</span>
    </div>
  );
};

export default StatPill;