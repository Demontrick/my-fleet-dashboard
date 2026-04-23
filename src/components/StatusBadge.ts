import React from "react"

export default function StatusBadge({ status }: { status: "charging" | "active" | "idle" }) {
  const styles: Record<string, React.CSSProperties> = {
    charging: { background: "#dbeafe", color: "#1d4ed8", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 600 },
    active: { background: "#dcfce7", color: "#166534", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 600 },
    idle: { background: "#fef3c7", color: "#92400e", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 600 },
  }

  const icon = status === "charging" ? "⚡" : status === "active" ? "🟢" : "⏸"

  return React.createElement("span", { style: styles[status] }, `${icon} ${status}`)
}