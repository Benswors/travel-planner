import { Search } from 'lucide-react'
import type { FormEvent } from 'react'

interface CountryOption {
  code: string
  name: string
}

interface CitySearchFormProps {
  query: string
  country: string
  sort: string
  countries: CountryOption[]
  onSearch: (query: string) => void
  onCountryChange: (country: string) => void
  onSortChange: (sort: string) => void
}

export default function CitySearchForm({
  query,
  country,
  sort,
  countries,
  onSearch,
  onCountryChange,
  onSortChange,
}: CitySearchFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    onSearch(String(values.get('query') ?? '').trim())
  }

  return (
    <form className="city-search" onSubmit={handleSubmit} role="search">
      <label className="field city-search__query">
        <span className="field__label">Назва міста</span>
        <span className="city-search__input-wrap">
          <Search size={20} aria-hidden="true" />
          <input
            key={query}
            className="field__input city-search__input"
            type="search"
            name="query"
            defaultValue={query}
            placeholder="Наприклад, Прага"
            maxLength={100}
            minLength={2}
          />
        </span>
      </label>

      <label className="field">
        <span className="field__label">Країна</span>
        <select
          className="field__input"
          value={country}
          onChange={(event) => onCountryChange(event.target.value)}
        >
          <option value="">Усі країни</option>
          {countries.map((item) => (
            <option key={item.code} value={item.code}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span className="field__label">Сортування</span>
        <select
          className="field__input"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="name">За назвою</option>
          <option value="population">За населенням</option>
        </select>
      </label>

      <button className="button button--primary" type="submit">
        Знайти
      </button>
    </form>
  )
}
