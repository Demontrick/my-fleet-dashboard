import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { mockVehicles, computeSummary } from "../mocks/vehicles"
import type { Vehicle } from "../types/vehicle"

const fetchFleet = async (): Promise<Vehicle[]> => {
  await new Promise(r => setTimeout(r, 400))
  return mockVehicles
}

export function useFleet() {
  const queryClient = useQueryClient()

  const { data, isLoading, isError } = useQuery({
    queryKey: ["fleet"],
    queryFn: fetchFleet,
    refetchInterval: 5000,
  })

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Vehicle["status"] }) => {
      await new Promise(r => setTimeout(r, 200))
      return { id, status }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fleet"] })
    },
  })

  const summary = data ? computeSummary(data) : undefined

  return {
    vehicles: data,
    summary,
    isLoading,
    isError,
    updateStatus,
  }
}