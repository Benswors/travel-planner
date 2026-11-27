import { Building2, Heart, Plus, Users } from 'lucide-react'
import { Link } from 'react-router'
import type { City } from '../types/city'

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

        <button
          className="city-card__save"
          type="button"
          aria-label={`Зберегти: ${city.name}`}
          disabled
        >
          <Heart size={23} strokeWidth={1.7} aria-hidden="true" />
        </button>
      </div>

      <p className="city-card__population">
        <Users size={19} strokeWidth={1.7} aria-hidden="true" />
        {city.population === null
          ? 'Населення не вказано'
          : `${new Intl.NumberFormat('uk-UA').format(city.population)} осіб`}
      </p>

      <div className="city-card__actions">
        <Link className="button" to={`/destinations/${city.id}`}>
          Детальніше
        </Link>
        <button className="button button--primary" type="button" disabled>
          <Plus size={17} aria-hidden="true" />
          До подорожі
        </button>
      </div>
    </article>
  )
}
