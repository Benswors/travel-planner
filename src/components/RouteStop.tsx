import StopActions from './StopActions'
import { Link } from 'react-router'
import { useCity } from '../queries/cities'
import type { Trip, TripStop } from '../types/trip'
import RequestState from './RequestState'
import './RouteStop.scss'

interface RouteStopProps {
  trip: Trip
  stop: TripStop
  index: number
}

export default function RouteStop({ trip, stop, index }: RouteStopProps) {
  const city = useCity(stop.cityId)

  return (
    <article className="route-stop">
      <span className="route-stop__number">{index + 1}</span>
      <div className="route-stop__content">
        {city.data ? (
          <h3><Link to={`/destinations/${city.data.id}`}>{city.data.name}, {city.data.country}</Link></h3>
        ) : (
          <RequestState
            isPending={city.isPending}
            isPaused={city.fetchStatus === 'paused'}
            onRetry={() => { void city.refetch() }}
          />
        )}
        <p>День {stop.day}</p>
        {stop.note && <p className="route-stop__note">{stop.note}</p>}
        <StopActions trip={trip} stop={stop} index={index} city={city.data} />
      </div>
    </article>
  )
}
