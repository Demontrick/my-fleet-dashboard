export type { Vehicle, FleetSummary }

interface Vehicle {
  id: string
  plate: string
  driver: string
  status: "charging" | "active" | "idle"
  battery: number        // 0-100%
  temperature: number    // celsius, cold chain -18 to +5
  location: string
  co2_saved: number      // kg
  fuel_avoided: number   // litres
  electric_km: number
  last_updated: string
}

interface FleetSummary {
  total_vehicles: number
  active: number
  charging: number
  idle: number
  total_co2_saved: number
  total_fuel_avoided: number
  total_electric_km: number
}
