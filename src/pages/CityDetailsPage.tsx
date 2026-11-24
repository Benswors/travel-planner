import { Building2, Globe, MapPin, Users } from 'lucide-react'
import { Link, useParams } from 'react-router'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import { cities } from '../data/cities'

export default function CityDetailsPage() {
  const { cityId } = useParams()
  const city = cities.find((item) => String(item.id) === cityId)

  if (city) {
    return (
      <div className="container page">
        <Link className="city-details__back" to="/destinations">
          До міст
        </Link>
        <PageHeader
          title={city.name}
          description={`${city.country} · ${city.region}`}
        />

        <section className="city-details">
          <div className="city-details__heading">
            <Building2 size={26} aria-hidden="true" />
            <h2>Про місто</h2>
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
              <dd>{new Intl.NumberFormat('uk-UA').format(city.population)}</dd>
            </div>
            <div>
              <dt>Часовий пояс</dt>
              <dd>{city.timezone}</dd>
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
