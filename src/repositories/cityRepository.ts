import { http, HttpError } from '../api/http'
import { popularCityIds } from '../data/popularCities'
import { normalizeCountry } from '../data/countries'
import type { City } from '../types/city'

interface GeocodingCity {
  id: number
  name: string
  latitude: number
  longitude: number
  country?: string
  country_code?: string
  admin1?: string
  population?: number
  timezone?: string
}

interface GeocodingSearchResponse {
  results?: GeocodingCity[]
}

const baseUrl = import.meta.env.VITE_GEOCODING_API_URL

function toCity(result: GeocodingCity): City {
  return {
    id: result.id,
    name: result.name,
    country: result.country ?? result.country_code ?? 'Невідомо',
    countryCode: result.country_code ?? '',
    region: result.admin1 ?? '',
    population: result.population ?? null,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone ?? '',
  }
}

export const cityRepository = {
  async search(
    query: string,
    country: string,
    signal?: AbortSignal,
  ): Promise<City[]> {
    const name = query.trim()

    if (name.length < 2) return []

    const url = new URL('search', baseUrl)
    url.searchParams.set('name', name)
    url.searchParams.set('count', '100')
    url.searchParams.set('language', 'uk')
    if (country) url.searchParams.set('countryCode', country)

    const response = await http<GeocodingSearchResponse>(url, signal)
    return (response.results ?? [])
      .filter((result) => normalizeCountry(result.country_code ?? ''))
      .map(toCity)
  },

  async getById(id: number, signal?: AbortSignal): Promise<City> {
    const url = new URL('get', baseUrl)
    url.searchParams.set('id', String(id))
    url.searchParams.set('language', 'uk')

    try {
      const response = await http<GeocodingCity>(url, signal)

      if (!response?.id || !normalizeCountry(response.country_code ?? '')) {
        throw new HttpError(404, 'Місто не знайдено.')
      }

      return toCity(response)
    } catch (error) {
      if (error instanceof HttpError && error.status === 400) {
        throw new HttpError(404, 'Місто не знайдено.')
      }

      throw error
    }
  },

  getPopular(signal?: AbortSignal): Promise<City[]> {
    return Promise.all(
      popularCityIds.map((id) => cityRepository.getById(id, signal)),
    )
  },
}
