import { useQuery } from '@tanstack/react-query'
import { weatherRepository } from '../repositories/weatherRepository'
import type { City } from '../types/city'

export function useWeather(city: City) {
  return useQuery({
    queryKey: ['weather', city.latitude, city.longitude],
    queryFn: ({ signal }) => weatherRepository.getForecast(
      city.latitude,
      city.longitude,
      signal,
    ),
    staleTime: 10 * 60 * 1000,
  })
}
