import { useQuery } from '@tanstack/react-query'
import { cityRepository } from '../repositories/cityRepository'

export function useCities(query: string) {
  const name = query.trim()

  return useQuery({
    queryKey: ['cities', 'search', name],
    queryFn: ({ signal }) => name
      ? cityRepository.search(name, signal)
      : cityRepository.getPopular(signal),
  })
}

export function useCity(id: number) {
  return useQuery({
    queryKey: ['cities', 'detail', id],
    queryFn: ({ signal }) => cityRepository.getById(id, signal),
    enabled: Number.isSafeInteger(id) && id > 0,
  })
}
