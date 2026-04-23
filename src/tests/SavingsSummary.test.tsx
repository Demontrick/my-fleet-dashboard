import { render, screen } from "@testing-library/react"
import SavingsSummary from "../components/SavingsSummary"
import type { FleetSummary } from "../types/vehicle"

const mockSummary: FleetSummary = {
  total_vehicles: 8,
  active: 3,
  charging: 3,
  idle: 2,
  total_co2_saved: 5200,
  total_fuel_avoided: 2100,
  total_electric_km: 34500,
}

describe("SavingsSummary", () => {
  it("renders CO2 saved", () => {
    render(<SavingsSummary summary={mockSummary} />)
    expect(screen.getByText(/5200/)).toBeInTheDocument()
  })

  it("renders fuel avoided", () => {
    render(<SavingsSummary summary={mockSummary} />)
    expect(screen.getByText(/2100/)).toBeInTheDocument()
  })

  it("renders electric km", () => {
    render(<SavingsSummary summary={mockSummary} />)
    expect(screen.getByText(/34500/)).toBeInTheDocument()
  })
})