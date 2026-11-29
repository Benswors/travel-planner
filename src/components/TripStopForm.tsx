import { useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createTripStopSchema } from '../schemas/tripStop'
import { tripDuration } from '../utils/tripDates'
import type { City } from '../types/city'
import type { Trip, TripStop, TripStopInput } from '../types/trip'
import CityPicker from './CityPicker'
import './TripForm.scss'

interface TripStopFormProps {
  trips: Trip[]
  initialTripId?: string
  city?: City
  initialStop?: TripStop
  initialCity?: City
  busy: boolean
  error?: string
  onSubmit: (tripId: string, input: TripStopInput) => Promise<void>
  onCancel: () => void
}

export default function TripStopForm({
  trips, initialTripId, city, initialStop, initialCity, busy, error, onSubmit, onCancel,
}: TripStopFormProps) {
  const id = useId()
  const [tripId, setTripId] = useState(initialTripId ?? trips[0].id)
  const trip = trips.find((item) => item.id === tripId)
  const maximumDay = trip ? tripDuration(trip.startDate, trip.endDate) : 1
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<TripStopInput>({
    resolver: zodResolver(createTripStopSchema(maximumDay)),
    defaultValues: {
      cityId: initialStop?.cityId ?? city?.id ?? 0,
      day: initialStop?.day ?? 1,
      note: initialStop?.note ?? '',
    },
  })
  const pending = busy || isSubmitting

  return (
    <form
      aria-busy={pending || undefined}
      noValidate
      onSubmit={handleSubmit((input) => onSubmit(tripId, input))}
    >
      <fieldset className="trip-form__fields" disabled={pending}>
        <label className="field">
          <span className="field__label">Подорож</span>
          <select
            className="field__input"
            value={tripId}
            disabled={!!initialStop}
            onChange={(event) => setTripId(event.target.value)}
          >
            {trips.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
          </select>
        </label>
        {city ? (
          <p>Місто: <strong>{city.name}</strong>, {city.country}</p>
        ) : (
          <Controller
            name="cityId"
            control={control}
            render={({ field }) => (
              <CityPicker
                value={field.value}
                inputRef={field.ref}
                initialCity={initialCity}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.cityId?.message}
              />
            )}
          />
        )}
        <label className="field">
          <span className="field__label" id={`${id}-day-label`}>День подорожі</span>
          <input
            className="field__input"
            type="number"
            min={1}
            max={maximumDay}
            aria-labelledby={`${id}-day-label`}
            aria-invalid={!!errors.day}
            aria-describedby={errors.day ? `${id}-day-error` : undefined}
            {...register('day', { valueAsNumber: true })}
          />
          {errors.day && (
            <span className="trip-form__error" id={`${id}-day-error`} role="alert">
              {errors.day.message}
            </span>
          )}
        </label>
        <label className="field">
          <span className="field__label" id={`${id}-note-label`}>Нотатка</span>
          <textarea
            className="field__input"
            rows={3}
            placeholder="Що хочеш побачити?"
            aria-labelledby={`${id}-note-label`}
            aria-invalid={!!errors.note}
            aria-describedby={errors.note ? `${id}-note-error` : undefined}
            {...register('note')}
          />
          {errors.note && (
            <span className="trip-form__error" id={`${id}-note-error`} role="alert">
              {errors.note.message}
            </span>
          )}
        </label>
        {error && <p className="trip-form__error" role="alert">{error}</p>}
        <div className="trip-form__actions">
          <button className="button" type="button" onClick={onCancel}>Скасувати</button>
          <button className="button button--primary" type="submit" disabled={!trip}>
            {pending ? 'Збереження…' : initialStop ? 'Зберегти зміни' : 'Додати зупинку'}
          </button>
        </div>
      </fieldset>
    </form>
  )
}
