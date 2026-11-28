import AddStopButton from '../components/AddStopButton'
import { Building2, Globe, MapPin, Users } from 'lucide-react'
import { Link, useParams } from 'react-router'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import RequestState from '../components/RequestState'
import { HttpError } from '../api/http'
import { useCity } from '../queries/cities'
import CityWeather from '../components/CityWeather'
import SaveCityButton from '../components/SaveCityButton'

export default function CityDetailsPage() {
  const { cityId } = useParams()
  const id = Number(cityId)
  const cityQuery = useCity(id)
  const city = cityQuery.data
  const invalidId = !Number.isSafeInteger(id) || id <= 0
  const notFound = cityQuery.error instanceof HttpError
    && cityQuery.error.status === 404

  if (!invalidId && !notFound && (cityQuery.isPending || cityQuery.isError)) {
    return (
      <div className="container page">
        <Link className="city-details__back" to="/destinations">
          До міст
        </Link>
        <RequestState
          isPending={cityQuery.isPending}
          isPaused={cityQuery.fetchStatus === 'paused'}
          onRetry={() => { void cityQuery.refetch() }}
        />
      </div>
    )
  }

  if (city) {
    return (
      <div className="container page">
        <Link className="city-details__back" to="/destinations">
          До міст
        </Link>
        <PageHeader
          title={city.name}
          description={[city.country, city.region].filter(Boolean).join(' · ')}
        />

        <section className="city-details">
          <div className="city-details__heading">
            <Building2 size={26} aria-hidden="true" />
            <h2>Про місто</h2>
            <SaveCityButton city={city} />
          </div>

          <dl className="city-details__facts">
            <div>
              <dt>
                <Globe size={17} aria-hidden="true" />
                Країна
              </dt>
              <dd>{city.country}</dd>
            </div>
            <div>
              <dt>
                <Users size={17} aria-hidden="true" />
                Населення
              </dt>
              <dd>
                {city.population === null
                  ? 'Немає даних'
                  : new Intl.NumberFormat('uk-UA').format(city.population)}
              </dd>
            </div>
            <div>
              <dt>Часовий пояс</dt>
              <dd>{city.timezone || 'Немає даних'}</dd>
            </div>
            <div>
              <dt>
                <MapPin size={17} aria-hidden="true" />
                Координати
              </dt>
              <dd>
                {city.latitude}°, {city.longitude}°
              </dd>
            </div>
          </dl>
        </section>
        <div className="add-stop-action">
          <AddStopButton city={city} />
        </div>
        <CityWeather city={city} />
      </div>
    )
  }

  return (
    <div className="container page">
      <EmptyState
        title="Місто не знайдено"
        description="Оберіть інший напрямок у каталозі міст."
        linkTo="/destinations"
        linkLabel="До міст"
      />
    </div>
  )
}
