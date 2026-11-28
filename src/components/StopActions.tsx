import { useState } from 'react'
import { useChangeStop } from '../queries/trips'
import type { StopChange } from '../queries/trips'
import type { City } from '../types/city'
import type { Trip, TripStop, TripStopInput } from '../types/trip'
import Dialog from './Dialog'
import TripStopForm from './TripStopForm'
import './StopActions.scss'

interface StopActionsProps {
  trip: Trip
  stop: TripStop
  index: number
  city?: City
}

export default function StopActions({ trip, stop, index, city }: StopActionsProps) {
  const [mode, setMode] = useState<'edit' | 'delete' | null>(null)
  const action = useChangeStop(trip.id)
  const label = `${city?.name ?? 'місто'}, день ${stop.day}`

  async function apply(change: StopChange) {
    try {
      await action.mutateAsync(change)
      if (change.type !== 'delete') setMode(null)
    } catch { return }
  }

  async function save(_tripId: string, input: TripStopInput) {
    await apply({ type: 'update', stopId: stop.id, input })
  }

  function open(next: 'edit' | 'delete') {
    action.reset()
    setMode(next)
  }

  return (
    <>
      <div className="stop-actions">
        <button
          className="button"
          type="button"
          aria-label={`Перемістити вгору: ${label}`}
          disabled={action.isPending || index === 0}
          onClick={() => { void apply({ type: 'move', stopId: stop.id, direction: -1 }) }}
        >
          Вгору
        </button>
        <button
          className="button"
          type="button"
          aria-label={`Перемістити вниз: ${label}`}
          disabled={action.isPending || index === trip.stops.length - 1}
          onClick={() => { void apply({ type: 'move', stopId: stop.id, direction: 1 }) }}
        >
          Вниз
        </button>
        <button
          className="button"
          type="button"
          aria-label={`Редагувати зупинку: ${label}`}
          disabled={action.isPending || !city}
          onClick={() => open('edit')}
        >
          Редагувати
        </button>
        <button
          className="button"
          type="button"
          aria-label={`Видалити зупинку: ${label}`}
          disabled={action.isPending}
          onClick={() => open('delete')}
        >
          Видалити
        </button>
      </div>
      {mode === null && action.error && (
        <p className="stop-actions__error" role="alert">{action.error.message}</p>
      )}
      {mode === null && action.isSuccess && (
        <p role="status">Зупинку оновлено.</p>
      )}
      {mode === 'edit' && (
        <Dialog title="Редагування зупинки" busy={action.isPending} onClose={() => setMode(null)}>
          <TripStopForm
            trips={[trip]}
            initialTripId={trip.id}
            initialStop={stop}
            initialCity={city}
            busy={action.isPending}
            error={action.error?.message}
            onSubmit={save}
            onCancel={() => setMode(null)}
          />
        </Dialog>
      )}
      {mode === 'delete' && (
        <Dialog title="Видалити зупинку?" busy={action.isPending} onClose={() => setMode(null)}>
          <p>{label}: місто й нотатку буде прибрано з цієї подорожі.</p>
          {action.error && (
            <p className="stop-actions__error" role="alert">{action.error.message}</p>
          )}
          <div className="stop-actions">
            <button className="button" type="button" disabled={action.isPending} onClick={() => setMode(null)}>
              Залишити
            </button>
            <button
              className="button button--primary"
              type="button"
              disabled={action.isPending}
              onClick={() => { void apply({ type: 'delete', stopId: stop.id }) }}
            >
              {action.isPending ? 'Видалення…' : 'Видалити зупинку'}
            </button>
          </div>
        </Dialog>
      )}
    </>
  )
}
