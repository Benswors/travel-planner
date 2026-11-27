import { Luggage } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import CityCard from '../components/CityCard'
import CitySearchForm from '../components/CitySearchForm'
import EmptyState from '../components/EmptyState'
import Pagination from '../components/Pagination'
import RequestState from '../components/RequestState'
import { useCities } from '../queries/cities'

const pageSize = 6

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const country = searchParams.get('country') ?? ''
  const sort = searchParams.get('sort') === 'population' ? 'population' : 'name'
  const citiesQuery = useCities(query)
  const cities = citiesQuery.data ?? []

  const countries = cities
    .map((city) => ({ code: city.countryCode, name: city.country }))
    .filter((item, index, items) =>
      item.code && items.findIndex((country) => country.code === item.code) === index,
    )
    .sort((first, second) => first.name.localeCompare(second.name, 'uk'))

  const filteredCities = cities
    .filter((city) => !country || city.countryCode === country)
    .sort((first, second) =>
      sort === 'population'
        ? (second.population ?? 0) - (first.population ?? 0)
        : first.name.localeCompare(second.name, 'uk'),
    )

  const totalPages = Math.max(1, Math.ceil(filteredCities.length / pageSize))
  const requestedPage = Number(searchParams.get('page'))
  const page = Number.isInteger(requestedPage)
    ? Math.min(Math.max(1, requestedPage), totalPages)
    : 1
  const visibleCities = filteredCities.slice((page - 1) * pageSize, page * pageSize)

  function updateFilter(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')

    if (value && !(key === 'sort' && value === 'name')) {
      next.set(key, value)
    } else {
      next.delete(key)
    }

    setSearchParams(next)
  }

  function changePage(nextPage: number) {
    const next = new URLSearchParams(searchParams)

    if (nextPage === 1) {
      next.delete('page')
    } else {
      next.set('page', String(nextPage))
    }

    setSearchParams(next)
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero__title">Сплануй свою наступну подорож</h1>
          <p className="hero__description">
            Знаходь міста, переглядай погоду та створюй власні маршрути.
          </p>
        </div>
      </section>

      <div className="container destinations">
        <CitySearchForm
          query={query}
          country={country}
          sort={sort}
          countries={countries}
          onSearch={(value) => updateFilter('q', value)}
          onCountryChange={(value) => updateFilter('country', value)}
          onSortChange={(value) => updateFilter('sort', value)}
        />

        <section aria-labelledby="cities-title">
          <div className="destinations__heading">
            <h2 id="cities-title">Міста</h2>
            <p className="destinations__count" role="status">
              {citiesQuery.isPending
                ? 'Завантаження…'
                : citiesQuery.isError
                  ? 'Дані недоступні'
                  : `Знайдено: ${filteredCities.length}`}
            </p>
          </div>

          {citiesQuery.isPending || citiesQuery.isError ? (
            <RequestState
              isPending={citiesQuery.isPending}
              isPaused={citiesQuery.fetchStatus === 'paused'}
              onRetry={() => { void citiesQuery.refetch() }}
            />
          ) : visibleCities.length ? (
            <div className="city-grid">
              {visibleCities.map((city) => (
                <CityCard key={city.id} city={city} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Міст не знайдено"
              description="Спробуй іншу назву або зміни вибрану країну."
              linkTo="/destinations"
              linkLabel="Скинути фільтри"
            />
          )}

          {citiesQuery.isSuccess && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={changePage}
            />
          )}
        </section>

        <section className="trip-banner">
          <Luggage size={36} strokeWidth={1.6} aria-hidden="true" />
          <div className="trip-banner__text">
            <h2>Мої подорожі</h2>
            <p>Зберігай міста та складай маршрут на кожен день.</p>
          </div>
          <Link className="button button--primary" to="/trips">
            Переглянути
          </Link>
        </section>
      </div>
    </>
  )
}
