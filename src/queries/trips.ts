import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { tripRepository } from '../repositories/tripRepository'
import type { Trip, TripInput, TripStopInput } from '../types/trip'

export const tripKeys = {
  list: ['trips', 'list'] as const,
  detail: (id: string) => ['trips', 'detail', id] as const,
}

export function useTrips() {
  return useQuery({
    queryKey: tripKeys.list,
    queryFn: () => tripRepository.getAll(),
    staleTime: 0,
    networkMode: 'always',
    retry: false,
  })
}

export function useTrip(id?: string) {
  return useQuery({
    queryKey: tripKeys.detail(id ?? ''),
    queryFn: () => tripRepository.getById(id ?? ''),
    enabled: !!id,
    staleTime: 0,
    networkMode: 'always',
    retry: false,
  })
}

export function useSaveTrip(id?: string) {
  const queryClient = useQueryClient()

  return useMutation({
    networkMode: 'always',
    mutationFn: (input: TripInput) => id
      ? tripRepository.update(id, input)
      : tripRepository.create(input),
    onSuccess: async (trip) => {
      queryClient.setQueryData(tripKeys.detail(trip.id), trip)
      await queryClient.invalidateQueries({ queryKey: tripKeys.list })
    },
  })
}

export function useDeleteTrip(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    networkMode: 'always',
    mutationFn: () => tripRepository.delete(id),
    onSuccess: async () => {
      queryClient.setQueryData(tripKeys.detail(id), null)
      queryClient.setQueryData<Trip[]>(tripKeys.list, (trips) =>
        trips?.filter((trip) => trip.id !== id),
      )
      await queryClient.invalidateQueries({ queryKey: tripKeys.list })
    },
  })
}

export function useAddStop() {
  const queryClient = useQueryClient()

  return useMutation({
    networkMode: 'always',
    mutationFn: ({ tripId, input }: { tripId: string; input: TripStopInput }) =>
      tripRepository.addStop(tripId, input),
    onSuccess: async (trip) => {
      queryClient.setQueryData(tripKeys.detail(trip.id), trip)
      await queryClient.invalidateQueries({ queryKey: tripKeys.list })
    },
  })
}

export type StopChange =
  | { type: 'update'; stopId: string; input: TripStopInput }
  | { type: 'delete'; stopId: string }
  | { type: 'move'; stopId: string; direction: -1 | 1 }

export function useChangeStop(tripId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    networkMode: 'always',
    mutationFn: (change: StopChange) => {
      switch (change.type) {
        case 'update':
          return tripRepository.updateStop(tripId, change.stopId, change.input)
        case 'delete':
          return tripRepository.deleteStop(tripId, change.stopId)
        case 'move':
          return tripRepository.moveStop(tripId, change.stopId, change.direction)
      }
    },
    onSuccess: async (trip) => {
      queryClient.setQueryData(tripKeys.detail(trip.id), trip)
      await queryClient.invalidateQueries({ queryKey: tripKeys.list })
    },
  })
}
