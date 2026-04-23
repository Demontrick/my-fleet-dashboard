import type { Vehicle } from "../types/vehicle"
import StatusBadge from "./StatusBadge"

type Props = {
  vehicle: Vehicle
  onStatusChange: (id: string, status: Vehicle["status"]) => void
}

const getBatteryColor = (level: number) => {
  if (level <= 25) return "#dc2626"
  if (level <= 50) return "#f59e0b"
  return "#16a34a"
}

const getTempColor = (temp: number) => {
  if (temp > 5) return "#dc2626"   // too warm — cold chain breach
  if (temp < -18) return "#1d4ed8" // too cold
  return "#16a34a"                  // safe range
}

export default function VehicleCard({ vehicle, onStatusChange }: Props) {
  return (
    <div style={{
      border: "1px solid #E5E7EB",
      borderRadius: 12,
      padding: "16px 20px",
      background: "white",
      display: "flex",
      flexDirection: "column",
      gap: 12,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#111827" }}>
            {vehicle.plate}
          </span>
          <span style={{ marginLeft: 10, fontSize: 13, color: "#6B7280" }}>
            {vehicle.driver}
          </span>
        </div>
        <StatusBadge status={vehicle.status} />
      </div>

      <div style={{ display: "flex", gap: 16, fontSize: 13, color: "#374151" }}>
        <span>📍 {vehicle.location}</span>
        <span style={{ color: getBatteryColor(vehicle.battery) }}>
          🔋 {vehicle.battery}%
        </span>
        <span style={{ color: getTempColor(vehicle.temperature) }}>
          🌡️ {vehicle.temperature}°C
        </span>
      </div>

      <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#6B7280" }}>
        <span>💨 {vehicle.co2_saved}kg CO₂ saved</span>
        <span>⛽ {vehicle.fuel_avoided}L avoided</span>
        <span>⚡ {vehicle.electric_km}km electric</span>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {(["active", "charging", "idle"] as Vehicle["status"][])
          .filter(s => s !== vehicle.status)
          .map(s => (
            <button
              key={s}
              onClick={() => onStatusChange(vehicle.id, s)}
              style={{
                padding: "4px 10px", borderRadius: 6,
                border: "1px solid #E5E7EB",
                background: "white", color: "#374151",
                cursor: "pointer", fontSize: 12
              }}
            >
              Set {s}
            </button>
          ))}
      </div>
    </div>
  )
}