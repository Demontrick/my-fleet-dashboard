import React from "react"
import type { FleetSummary } from "../types/vehicle"

export default function SavingsSummary({ summary }: { summary: FleetSummary }) {
  const cardStyle: React.CSSProperties = {
    flex: 1,
    padding: "16px",
    borderRadius: "12px",
    background: "#f0fdf4",
    margin: "0 8px",
  }

  return (
    <div style={{ display: "flex", marginBottom: "20px" }}>
      <div style={cardStyle}>
        <h4>CO₂ Saved</h4>
        <p>{summary.total_co2_saved} kg</p>
      </div>
      <div style={cardStyle}>
        <h4>Fuel Avoided</h4>
        <p>{summary.total_fuel_avoided} L</p>
      </div>
      <div style={cardStyle}>
        <h4>Electric KM</h4>
        <p>{summary.total_electric_km} km</p>
      </div>
    </div>
  )
}
