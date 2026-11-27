import { http } from '../api/http'
import type { WeatherDay } from '../types/weather'

interface ForecastResponse {
  daily?: {
    time: string[]
    weather_code?: (number | null)[]
    temperature_2m_max?: (number | null)[]
    temperature_2m_min?: (number | null)[]
    precipitation_probability_max?: (number | null)[]
  }
}

export const weatherRepository = {
  async getForecast(
    latitude: number,
    longitude: number,
    signal?: AbortSignal,
  ): Promise<WeatherDay[]> {
    const url = new URL(import.meta.env.VITE_WEATHER_API_URL)
    url.searchParams.set('latitude', String(latitude))
    url.searchParams.set('longitude', String(longitude))
    url.searchParams.set('timezone', 'auto')
    url.searchParams.set('forecast_days', '7')
    url.searchParams.set('temperature_unit', 'celsius')
    url.searchParams.set('daily', [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
    ].join(','))

    const { daily } = await http<ForecastResponse>(url, signal)

    return (daily?.time ?? []).map((date, index) => ({
      date,
      code: daily?.weather_code?.[index] ?? null,
      maxTemperature: daily?.temperature_2m_max?.[index] ?? null,
      minTemperature: daily?.temperature_2m_min?.[index] ?? null,
      precipitationProbability: daily?.precipitation_probability_max?.[index] ?? null,
    }))
  },
}
