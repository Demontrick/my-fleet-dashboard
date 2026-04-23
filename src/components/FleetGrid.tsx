import { useFleet } from "../hooks/useFleet"
import VehicleCard from "./VehicleCard"
import SavingsSummary from "./SavingsSummary"
import type { Vehicle } from "../types/vehicle"

export default function FleetGrid() {
  const { vehicles, summary, isLoading, isError, updateStatus } = useFleet()

  if (isLoading) return (
    <div style={{ textAlign: "center", padding: 40, color: "#6B7280" }}>
      Loading fleet data...
    </div>
  )

  if (isError) return (
    <div style={{ textAlign: "center", padding: 40, color: "#dc2626" }}>
      Failed to load fleet.
    </div>
  )

  return (
    <div>
      {summary && <SavingsSummary summary={summary} />}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
        gap: 16
      }}>
        {vehicles?.map(v => (
          <VehicleCard
            key={v.id}
            vehicle={v}
            onStatusChange={(id, status) =>
              updateStatus.mutate({ id, status: status as Vehicle["status"] })
            }
          />
        ))}
      </div>

      <div style={{ marginTop: 12, fontSize: 12, color: "#9CA3AF", textAlign: "right" }}>
        Auto-refreshing every 5 seconds
      </div>
    </div>
  )
}