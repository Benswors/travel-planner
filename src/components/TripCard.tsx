import { Link } from 'react-router'
import DeleteTripButton from './DeleteTripButton'
import type { Trip } from '../types/trip'
import { formatTripDate } from '../utils/tripDates'

interface TripCardProps {
  trip: Trip
}

export default function TripCard({ trip }: TripCardProps) {
  return (
    <article className="city-card">
      <h2 className="city-card__name">
        <Link to={`/trips/${trip.id}`}>{trip.name}</Link>
      </h2>
      <p className="city-card__population">
        {formatTripDate(trip.startDate)} — {formatTripDate(trip.endDate)}
      </p>
      <div className="city-card__actions">
        <Link
          className="button button--primary"
          to={`/trips/${trip.id}`}
          aria-label={`Відкрити подорож: ${trip.name}`}
        >
          Відкрити
        </Link>
        <Link
          className="button"
          to={`/trips/${trip.id}/edit`}
          aria-label={`Редагувати подорож: ${trip.name}`}
        >
          Редагувати
        </Link>
        <DeleteTripButton trip={trip} />
      </div>
    </article>
  )
}
