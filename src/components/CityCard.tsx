import AddStopButton from './AddStopButton'
import { Building2, Users } from 'lucide-react'
import { Link } from 'react-router'
import type { City } from '../types/city'
import SaveCityButton from './SaveCityButton'

interface CityCardProps {
  city: City
}

export default function CityCard({ city }: CityCardProps) {
  return (
    <article className="city-card">
      <div className="city-card__top">
        <span className="city-card__icon">
          <Building2 size={28} strokeWidth={1.6} aria-hidden="true" />
        </span>

        <div className="city-card__heading">
          <h3 className="city-card__name">
            <Link to={`/destinations/${city.id}`}>{city.name}</Link>
          </h3>
          <p className="city-card__country">{city.country}</p>
        </div>

        <SaveCityButton city={city} />
      </div>

      <p className="city-card__population">
        <Users size={19} strokeWidth={1.7} aria-hidden="true" />
        {city.population === null
          ? 'Населення не вказано'
          : `${new Intl.NumberFormat('uk-UA').format(city.population)} осіб`}
      </p>

      <div className="city-card__actions">
        <Link
          className="button"
          to={`/destinations/${city.id}`}
          aria-label={`Детальніше про місто: ${city.name}`}
        >
          Детальніше
        </Link>
        <AddStopButton city={city} />
      </div>
    </article>
  )
}
