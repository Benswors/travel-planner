import { Luggage } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import CityCard from '../components/CityCard'
import CitySearchForm from '../components/CitySearchForm'
import EmptyState from '../components/EmptyState'
import Pagination from '../components/Pagination'
import RequestState from '../components/RequestState'
import { useCities } from '../queries/cities'
import { countries } from '../data/countries'
import { useCityFilters } from '../hooks/useCityFilters'

const pageSize = 6

export default function DestinationsPage() {
  const {
    query,
    country,
    sort,
    page: requestedPage,
    updateFilter,
    changePage,
  } = useCityFilters()
  const citiesQuery = useCities(query, country)
  const cities = citiesQuery.data ?? []

  const filteredCities = cities
    .filter((city) => !country || city.countryCode === country)
    .sort((first, second) =>
      sort === 'population'
        ? (second.population ?? 0) - (first.population ?? 0)
        : first.name.localeCompare(second.name, 'uk') || first.id - second.id,
    )

  const totalPages = Math.max(1, Math.ceil(filteredCities.length / pageSize))
  const page = Math.min(requestedPage, totalPages)
  const visibleCities = filteredCities.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => {
    if (citiesQuery.isSuccess && requestedPage !== page) {
      changePage(page, true)
    }
  }, [citiesQuery.isSuccess, requestedPage, page, changePage])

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
              onPageChange={(nextPage) => changePage(nextPage)}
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
