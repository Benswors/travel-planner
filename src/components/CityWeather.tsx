import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
} from 'lucide-react'
import { useWeather } from '../queries/weather'
import type { City } from '../types/city'
import EmptyState from './EmptyState'
import RequestState from './RequestState'
import './CityWeather.scss'

interface CityWeatherProps {
  city: City
}

function weatherCondition(code: number | null) {
  if (code === 0) return { label: 'Ясно', Icon: Sun }
  if (code === 1 || code === 2) return { label: 'Мінлива хмарність', Icon: CloudSun }
  if (code === 3) return { label: 'Хмарно', Icon: Cloud }
  if (code === 45 || code === 48) return { label: 'Туман', Icon: CloudFog }
  if ([51, 53, 55, 56, 57].includes(code ?? -1)) {
    return { label: 'Мряка', Icon: CloudDrizzle }
  }
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code ?? -1)) {
    return { label: 'Дощ', Icon: CloudRain }
  }
  if ([71, 73, 75, 77, 85, 86].includes(code ?? -1)) {
    return { label: 'Сніг', Icon: CloudSnow }
  }
  if ([95, 96, 99].includes(code ?? -1)) {
    return { label: 'Гроза', Icon: CloudLightning }
  }
  return { label: 'Немає даних', Icon: Cloud }
}

const dateFormat = new Intl.DateTimeFormat('uk-UA', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

function temperature(value: number | null) {
  return value === null ? '—' : `${Math.round(value)} °C`
}

export default function CityWeather({ city }: CityWeatherProps) {
  const forecast = useWeather(city)

  return (
    <section className="city-details city-weather" aria-label="Погода">
      <h2>Прогноз на 7 днів</h2>
      <p className="city-weather__description">
        Найближчі дні за місцевими датами міста. Для віддалених дат подорожі
        прогноз ще недоступний.
      </p>

      {forecast.isPending || forecast.isError ? (
        <RequestState
          isPending={forecast.isPending}
          isPaused={forecast.fetchStatus === 'paused'}
          onRetry={() => { void forecast.refetch() }}
          loadingMessage="Отримуємо прогноз погоди."
        />
      ) : forecast.data.length === 0 ? (
        <EmptyState
          title="Прогноз недоступний"
          description="Для цього міста немає погодних даних."
        />
      ) : (
        <div className="city-weather__days">
          {forecast.data.map((day) => {
            const { label, Icon } = weatherCondition(day.code)

            return (
              <article className="city-weather__day" key={day.date}>
                <time dateTime={day.date}>
                  {dateFormat.format(new Date(`${day.date}T12:00:00Z`))}
                </time>
                <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                <p className="city-weather__condition">{label}</p>
                <p>Макс.: <strong>{temperature(day.maxTemperature)}</strong></p>
                <p>Мін.: {temperature(day.minTemperature)}</p>
                <p>
                  Опади: {day.precipitationProbability === null
                    ? '—'
                    : `${day.precipitationProbability}%`}
                </p>
              </article>
            )
          })}
        </div>
      )}

      <a
        className="city-weather__source"
        href="https://open-meteo.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Погодні дані: Open-Meteo
      </a>
    </section>
  )
}
