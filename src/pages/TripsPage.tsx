import { Link, Outlet, useLocation } from 'react-router'
import { useTrips } from '../queries/trips'
import RequestState from '../components/RequestState'
import TripCard from '../components/TripCard'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import './TripsPage.scss'

export default function TripsPage() {
  const trips = useTrips()
  const location = useLocation()
  const notice = location.state?.notice

  return (
    <div className="container page">
      <div className="trip-list__toolbar">
        <PageHeader
          title="Мої подорожі"
          description="Дати, напрямки та план твоєї поїздки."
        />
        <Link className="button button--primary" to="/trips/new">
          Нова подорож
        </Link>
      </div>
      {typeof notice === 'string' && (
        <p className="trip-list__notice" role="status">{notice}</p>
      )}
      {trips.isPending || trips.isError ? (
        <RequestState
          isPending={trips.isPending}
          isPaused={trips.fetchStatus === 'paused'}
          onRetry={() => { void trips.refetch() }}
          loadingMessage="Отримуємо список подорожей."
        />
      ) : trips.data.length ? (
        <div className="city-grid">
          {trips.data.map((trip) => <TripCard key={trip.id} trip={trip} />)}
        </div>
      ) : (
        <EmptyState
          title="Твоя наступна подорож попереду"
          description="Почни з вибору міста, яке хочеш відвідати."
          linkTo="/destinations"
          linkLabel="Обрати місто"
        />
      )}
      <Outlet />
    </div>
  )
}
