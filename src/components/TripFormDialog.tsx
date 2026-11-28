import { useNavigate, useParams } from 'react-router'
import { useSaveTrip, useTrip } from '../queries/trips'
import type { TripInput } from '../types/trip'
import Dialog from './Dialog'
import EmptyState from './EmptyState'
import RequestState from './RequestState'
import TripForm from './TripForm'

export default function TripFormDialog() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const trip = useTrip(tripId)
  const save = useSaveTrip(tripId)
  const close = () => { void navigate('/trips') }

  async function submit(input: TripInput) {
    try {
      await save.mutateAsync(input)
      await navigate('/trips', {
        state: { notice: tripId ? 'Подорож оновлено.' : 'Подорож створено.' },
      })
    } catch {
      return
    }
  }

  return (
    <Dialog
      title={tripId ? 'Редагування подорожі' : 'Нова подорож'}
      busy={save.isPending}
      onClose={close}
    >
      {tripId && (trip.isPending || trip.isError) ? (
        <RequestState
          isPending={trip.isPending}
          isPaused={trip.fetchStatus === 'paused'}
          onRetry={() => { void trip.refetch() }}
          loadingMessage="Отримуємо дані подорожі."
        />
      ) : tripId && !trip.data ? (
        <EmptyState
          title="Подорож не знайдено"
          description="Її могли видалити. Повернися до списку подорожей."
          linkTo="/trips"
          linkLabel="До подорожей"
        />
      ) : (
        <TripForm
          key={tripId ?? 'new'}
          trip={trip.data ?? undefined}
          busy={save.isPending}
          error={save.error?.message}
          onSubmit={submit}
          onCancel={close}
        />
      )}
    </Dialog>
  )
}
