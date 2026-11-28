import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Plus } from 'lucide-react'
import { useAddStop, useSaveTrip, useTrips } from '../queries/trips'
import type { City } from '../types/city'
import type { TripInput, TripStopInput } from '../types/trip'
import Dialog from './Dialog'
import RequestState from './RequestState'
import TripForm from './TripForm'
import TripStopForm from './TripStopForm'
import EmptyState from './EmptyState'
import './AddStopButton.scss'

interface AddStopButtonProps {
  city?: City
  tripId?: string
}

function AddStopDialog({ city, tripId, onClose }: AddStopButtonProps & { onClose: () => void }) {
  const trips = useTrips()
  const add = useAddStop()
  const create = useSaveTrip()
  const navigate = useNavigate()
  const [createdTripId, setCreatedTripId] = useState<string>()
  const busy = add.isPending || create.isPending
  const hasNoTrips = trips.isSuccess && trips.data.length === 0

  async function createTrip(input: TripInput) {
    try {
      const trip = await create.mutateAsync(input)
      setCreatedTripId(trip.id)
    } catch { return }
  }

  async function addStop(selectedTripId: string, input: TripStopInput) {
    try {
      const trip = await add.mutateAsync({ tripId: selectedTripId, input })
      onClose()
      await navigate(`/trips/${trip.id}`, { state: { notice: 'Місто додано до маршруту.' } })
    } catch { return }
  }

  return (
    <Dialog
      title={hasNoTrips ? 'Нова подорож' : 'Додати зупинку'}
      busy={busy}
      onClose={onClose}
    >
      {trips.isPending || trips.isError ? (
        <RequestState
          isPending={trips.isPending}
          isPaused={trips.fetchStatus === 'paused'}
          onRetry={() => { void trips.refetch() }}
          loadingMessage="Отримуємо список подорожей."
        />
      ) : hasNoTrips ? (
        <TripForm
          busy={create.isPending}
          error={create.error?.message}
          onSubmit={createTrip}
          onCancel={onClose}
        />
      ) : tripId && !trips.data.some((trip) => trip.id === tripId) ? (
        <EmptyState title="Подорож не знайдено" description="Її могли видалити. Перевір список подорожей." />
      ) : (
        <TripStopForm
          trips={trips.data}
          initialTripId={createdTripId ?? tripId}
          city={city}
          busy={add.isPending}
          error={add.error?.message}
          onSubmit={addStop}
          onCancel={onClose}
        />
      )}
    </Dialog>
  )
}

export default function AddStopButton({ city, tripId }: AddStopButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button className="button button--primary" type="button" onClick={() => setIsOpen(true)}>
        <Plus size={17} aria-hidden="true" />
        {city ? 'До подорожі' : 'Додати зупинку'}
      </button>
      {isOpen && <AddStopDialog city={city} tripId={tripId} onClose={() => setIsOpen(false)} />}
    </>
  )
}
