import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDeleteTrip } from '../queries/trips'
import type { Trip } from '../types/trip'
import Dialog from './Dialog'
import './DeleteTripButton.scss'

interface DeleteTripButtonProps {
  trip: Trip
}

export default function DeleteTripButton({ trip }: DeleteTripButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const remove = useDeleteTrip(trip.id)
  const navigate = useNavigate()

  async function confirmDelete() {
    try {
      await remove.mutateAsync()
      await navigate('/trips', { state: { notice: 'Подорож видалено.' } })
    } catch {
      return
    }
  }

  return (
    <>
      <button
        className="button"
        type="button"
        aria-label={`Видалити подорож: ${trip.name}`}
        onClick={() => { remove.reset(); setIsOpen(true) }}
      >
        Видалити
      </button>
      {isOpen && (
        <Dialog
          title="Видалити подорож?"
          busy={remove.isPending}
          onClose={() => setIsOpen(false)}
        >
          <p>Подорож «{trip.name}» та всі її зупинки буде видалено.</p>
          {remove.error && (
            <p className="trip-delete__error" role="alert">{remove.error.message}</p>
          )}
          <div className="trip-delete__actions">
            <button
              className="button"
              type="button"
              disabled={remove.isPending}
              onClick={() => setIsOpen(false)}
            >
              Залишити
            </button>
            <button
              className="button button--primary"
              type="button"
              disabled={remove.isPending}
              onClick={() => { void confirmDelete() }}
            >
              {remove.isPending ? 'Видалення…' : 'Видалити подорож'}
            </button>
          </div>
        </Dialog>
      )}
    </>
  )
}
