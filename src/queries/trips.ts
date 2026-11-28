import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { tripRepository } from '../repositories/tripRepository'
import type { TripInput } from '../types/trip'

export const tripKeys = {
  list: ['trips', 'list'] as const,
  detail: (id: string) => ['trips', 'detail', id] as const,
}

export function useTrips() {
  return useQuery({
    queryKey: tripKeys.list,
    queryFn: () => tripRepository.getAll(),
    staleTime: 0,
  })
}

export function useTrip(id?: string) {
  return useQuery({
    queryKey: tripKeys.detail(id ?? ''),
    queryFn: () => tripRepository.getById(id ?? ''),
    enabled: !!id,
    staleTime: 0,
  })
}

export function useSaveTrip(id?: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: TripInput) => id
      ? tripRepository.update(id, input)
      : tripRepository.create(input),
    onSuccess: async (trip) => {
      queryClient.setQueryData(tripKeys.detail(trip.id), trip)
      await queryClient.invalidateQueries({ queryKey: tripKeys.list })
    },
  })
}
