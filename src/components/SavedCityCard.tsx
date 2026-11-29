import { HttpError } from '../api/http'
import { useCity } from '../queries/cities'
import { useSavedCitiesStore } from '../stores/savedCities'
import CityCard from './CityCard'
import EmptyState from './EmptyState'
import RequestState from './RequestState'

interface SavedCityCardProps {
  cityId: number
}

export default function SavedCityCard({ cityId }: SavedCityCardProps) {
  const city = useCity(cityId)
  const removeCity = useSavedCitiesStore((state) => state.removeCity)

  if (city.data) {
    return (
      <div>
        <RequestState query={city} />
        <CityCard city={city.data} />
      </div>
    )
  }

  const notFound = city.error instanceof HttpError && city.error.status === 404

  return (
    <article className="city-card">
      {notFound ? (
        <EmptyState
          title="Місто недоступне"
          description="Цей напрямок більше недоступний. Його можна прибрати зі списку."
        />
      ) : (
        <RequestState
          query={city}
        />
      )}
      {city.isError && (
        <button
          className="button"
          type="button"
          onClick={() => removeCity(cityId)}
          aria-label={`Прибрати недоступне місто ${cityId}`}
        >
          Прибрати зі збережених
        </button>
      )}
    </article>
  )
}
