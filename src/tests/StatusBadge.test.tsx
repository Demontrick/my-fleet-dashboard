import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import StatusBadge from "../components/StatusBadge"

describe("StatusBadge", () => {
  it("renders charging status", () => {
    render(<StatusBadge status="charging" />)
    expect(screen.getByText(/charging/i)).toBeInTheDocument()
  })

  it("renders active status", () => {
    render(<StatusBadge status="active" />)
    expect(screen.getByText(/active/i)).toBeInTheDocument()
  })

  it("renders idle status", () => {
    render(<StatusBadge status="idle" />)
    expect(screen.getByText(/idle/i)).toBeInTheDocument()
  })
})