import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import FleetGrid from "./components/FleetGrid"

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        padding: "32px 24px",
        fontFamily: "Arial, sans-serif"
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#111827" }}>
              My Fleet Dashboard
            </h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B7280" }}>
              Real-time electric fleet monitoring — battery, temperature, savings
            </p>
          </div>
          <FleetGrid />
        </div>
      </div>
    </QueryClientProvider>
  )
}