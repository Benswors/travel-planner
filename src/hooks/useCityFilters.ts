import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { normalizeCountry } from '../data/countries'

export function useCityFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()
  const country = normalizeCountry(searchParams.get('country') ?? '')
  const sort = searchParams.get('sort') === 'population' ? 'population' : 'name'
  const requestedPage = Number(searchParams.get('page'))
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1

  useEffect(() => {
    const next = new URLSearchParams(searchParams)
    const values = { q: query, country, sort: sort === 'name' ? '' : sort }

    Object.entries(values).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })

    if (page > 1) next.set('page', String(page))
    else next.delete('page')

    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true })
    }
  }, [searchParams, setSearchParams, query, country, sort, page])

  function updateFilter(key: 'q' | 'country' | 'sort', value: string) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')

    if (value && !(key === 'sort' && value === 'name')) {
      next.set(key, value)
    } else {
      next.delete(key)
    }

    setSearchParams(next)
  }

  const changePage = useCallback((nextPage: number, replace = false) => {
    const next = new URLSearchParams(searchParams)

    if (nextPage > 1) next.set('page', String(nextPage))
    else next.delete('page')

    setSearchParams(next, { replace })
  }, [searchParams, setSearchParams])

  return { query, country, sort, page, updateFilter, changePage }
}
