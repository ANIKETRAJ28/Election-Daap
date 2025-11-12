import "./StateBadge.css";

const STATE_LABELS = ["Created", "Registration", "Voting", "Closed"];
const STATE_COLORS = ["#94a3b8", "#3b82f6", "#10b981", "#8b5cf6"];

interface StateBadgeProps {
  state: number | null;
}

export default function StateBadge({ state }: StateBadgeProps) {
  if (state === null) {
    return (
      <div className="state-badge" style={{ backgroundColor: "#94a3b8" }}>
        <span className="state-label">—</span>
      </div>
    );
  }

  const label = STATE_LABELS[state] || "Unknown";
  const color = STATE_COLORS[state] || "#94a3b8";

  return (
    <div className="state-badge" style={{ backgroundColor: color }}>
      <span className="state-dot"></span>
      <span className="state-label">{label}</span>
    </div>
  );
}

