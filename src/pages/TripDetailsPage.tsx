import AddStopButton from '../components/AddStopButton'
import RouteStop from '../components/RouteStop'
import { Link, useLocation, useParams } from 'react-router'
import DeleteTripButton from '../components/DeleteTripButton'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import RequestState from '../components/RequestState'
import { useTrip } from '../queries/trips'
import { formatTripDate, tripDuration } from '../utils/tripDates'
import './TripDetailsPage.scss'

export default function TripDetailsPage() {
  const { tripId } = useParams()
  const location = useLocation()
  const notice = location.state?.notice
  const tripQuery = useTrip(tripId)
  const trip = tripQuery.data

  return (
    <div className="container page">
      <Link className="city-details__back" to="/trips">Мої подорожі</Link>
      {tripQuery.isPending || tripQuery.isError ? (
        <RequestState
          isPending={tripQuery.isPending}
          isPaused={tripQuery.fetchStatus === 'paused'}
          onRetry={() => { void tripQuery.refetch() }}
          loadingMessage="Отримуємо дані подорожі."
        />
      ) : trip ? (
        <>
          <PageHeader
            title={trip.name}
            description={`${formatTripDate(trip.startDate)} — ${formatTripDate(trip.endDate)}`}
          />
          <div className="trip-details__actions">
            <Link className="button" to={`/trips/${trip.id}/edit`}>
              Редагувати
            </Link>
            <DeleteTripButton trip={trip} />
            <AddStopButton tripId={trip.id} />
          </div>
          {typeof notice === 'string' && <p role="status">{notice}</p>}
          <section className="city-details">
            <h2>План подорожі</h2>
            <dl className="city-details__facts">
              <div>
                <dt>Тривалість</dt>
                <dd>{tripDuration(trip.startDate, trip.endDate)} днів</dd>
              </div>
              <div>
                <dt>Кількість зупинок</dt>
                <dd>{trip.stops.length}</dd>
              </div>
            </dl>
            {trip.stops.length === 0 && (
              <p className="trip-details__empty">
                У цій подорожі ще немає запланованих зупинок.
              </p>
            )}
          </section>
          {trip.stops.map((stop, index) => (
            <RouteStop trip={trip} key={stop.id} stop={stop} index={index} />
          ))}
        </>
      ) : (
        <EmptyState
          title="Подорож не знайдено"
          description="Перевір список своїх подорожей."
          linkTo="/trips"
          linkLabel="До подорожей"
        />
      )}
    </div>
  )
}
