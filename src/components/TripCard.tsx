import { Link } from 'react-router'
import type { Trip } from '../types/trip'
import { formatTripDate } from '../utils/tripDates'

interface TripCardProps {
  trip: Trip
}

export default function TripCard({ trip }: TripCardProps) {
  return (
    <article className="city-card">
      <h2 className="city-card__name">{trip.name}</h2>
      <p className="city-card__population">
        {formatTripDate(trip.startDate)} — {formatTripDate(trip.endDate)}
      </p>
      <div className="city-card__actions">
        <Link className="button" to={`/trips/${trip.id}/edit`}>
          Редагувати
        </Link>
      </div>
    </article>
  )
}
