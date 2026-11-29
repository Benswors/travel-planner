import type { Ref } from 'react'
import type { City } from '../types/city'
import { useEffect, useId, useState } from 'react'
import { useCities } from '../queries/cities'
import RequestState from './RequestState'

interface CityPickerProps {
  value: number
  initialCity?: City
  inputRef?: Ref<HTMLInputElement>
  error?: string
  onChange: (id: number) => void
  onBlur: () => void
}

export default function CityPicker({
  value, initialCity, inputRef, error, onChange, onBlur,
}: CityPickerProps) {
  const id = useId()
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const cities = useCities(query, '')
  const debouncing = search.trim() !== query
  const waiting = debouncing || cities.isPending

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 300)
    return () => clearTimeout(timer)
  }, [search])

  return (
    <div className="trip-form__fields">
      <label className="field">
        <span className="field__label">Пошук міста</span>
        <input
          className="field__input"
          type="search"
          ref={inputRef}
          value={search}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder="Наприклад, Прага"
          onChange={(event) => { setSearch(event.target.value); onChange(0) }}
        />
      </label>
      {!debouncing && (
        <RequestState query={cities} loadingMessage="Шукаємо міста для маршруту." />
      )}
      {(debouncing || cities.data !== undefined) && (
        <label className="field">
          <span className="field__label" id={`${id}-label`}>Місто</span>
          <select
            className="field__input"
            value={value}
            disabled={waiting}
            onChange={(event) => onChange(Number(event.target.value))}
            onBlur={onBlur}
            aria-labelledby={`${id}-label`}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
          >
            <option value={0}>{waiting ? 'Пошук міст…' : 'Обери місто'}</option>
            {initialCity && value === initialCity.id
              && !cities.data?.some((city) => city.id === initialCity.id) && (
              <option value={initialCity.id}>{initialCity.name}, {initialCity.country}</option>
            )}
            {!waiting && cities.data?.map((city) => (
              <option key={city.id} value={city.id}>
                {[city.name, city.country, city.region].filter(Boolean).join(', ')}
              </option>
            ))}
          </select>
          {!waiting && cities.data?.length === 0 && (
            <span role="status">Міст не знайдено. Спробуй іншу назву.</span>
          )}
        </label>
      )}
      {error && <p className="trip-form__error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  )
}
