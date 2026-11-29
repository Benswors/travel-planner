import { useId } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createTripSchema } from '../schemas/trip'
import { today } from '../utils/tripDates'
import type { Trip, TripInput } from '../types/trip'
import './TripForm.scss'

interface TripFormProps {
  trip?: Trip
  busy: boolean
  error?: string
  onSubmit: (input: TripInput) => Promise<void>
  onCancel: () => void
}

export default function TripForm({
  trip,
  busy,
  error,
  onSubmit,
  onCancel,
}: TripFormProps) {
  const prefix = useId()
  const minimumDays = Math.max(1, ...(trip?.stops.map((stop) => stop.day) ?? []))
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TripInput>({
    resolver: zodResolver(createTripSchema(minimumDays)),
    defaultValues: {
      name: trip?.name ?? '',
      startDate: trip?.startDate ?? today(),
      endDate: trip?.endDate ?? today(),
    },
  })
  const pending = busy || isSubmitting

  return (
    <form
      className="trip-form"
      aria-busy={pending || undefined}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <fieldset className="trip-form__fields" disabled={pending}>
        <label className="field">
          <span className="field__label" id={`${prefix}-name-label`}>
            Назва подорожі
          </span>
          <input
            className="field__input"
            autoFocus
            placeholder="Наприклад, Вихідні у Празі"
            aria-invalid={!!errors.name}
            aria-labelledby={`${prefix}-name-label`}
            aria-describedby={errors.name ? `${prefix}-name-error` : undefined}
            {...register('name')}
          />
          {errors.name && (
            <span className="trip-form__error" id={`${prefix}-name-error`} role="alert">
              {errors.name.message}
            </span>
          )}
        </label>

        <div className="trip-form__dates">
          {([
            ['startDate', 'Дата початку'],
            ['endDate', 'Дата завершення'],
          ] as const).map(([name, label]) => (
            <label className="field" key={name}>
              <span className="field__label" id={`${prefix}-${name}-label`}>
                {label}
              </span>
              <input
                className="field__input"
                type="date"
                aria-invalid={!!errors[name]}
                aria-labelledby={`${prefix}-${name}-label`}
                aria-describedby={errors[name] ? `${prefix}-${name}-error` : undefined}
                {...register(name)}
              />
              {errors[name] && (
                <span className="trip-form__error" id={`${prefix}-${name}-error`} role="alert">
                  {errors[name].message}
                </span>
              )}
            </label>
          ))}
        </div>

        {error && <p className="trip-form__error" role="alert">{error}</p>}

        <div className="trip-form__actions">
          <button className="button" type="button" onClick={onCancel}>
            Скасувати
          </button>
          <button className="button button--primary" type="submit">
            {pending ? 'Збереження…' : trip ? 'Зберегти зміни' : 'Створити подорож'}
          </button>
        </div>
      </fieldset>
    </form>
  )
}
