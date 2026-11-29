import type { UseQueryResult } from '@tanstack/react-query'
import './RequestState.scss'

interface RequestStateProps {
  query: Pick<
    UseQueryResult<unknown>,
    'data' | 'error' | 'isPending' | 'isFetching' | 'fetchStatus' | 'refetch'
  >
  loadingMessage?: string
}

export default function RequestState({
  query,
  loadingMessage = 'Отримуємо інформацію про міста.',
}: RequestStateProps) {
  const isPaused = query.fetchStatus === 'paused'
  const loading = query.isPending || query.isFetching
  const hasData = query.data !== undefined

  if (!loading && !isPaused && !query.error) return null

  const title = isPaused
    ? 'Немає з’єднання'
    : loading
      ? hasData ? 'Оновлення даних…' : 'Завантаження…'
      : hasData ? 'Не вдалося оновити дані' : 'Не вдалося завантажити дані'

  const description = isPaused
    ? 'Завантаження продовжиться після відновлення з’єднання.'
    : loading
      ? loadingMessage
      : query.error?.message ?? 'Перевір з’єднання з інтернетом і повтори спробу.'

  const retryButton = query.error && !isPaused && (
    <button
      className="button button--primary"
      type="button"
      disabled={query.isFetching}
      onClick={() => { void query.refetch() }}
    >
      {query.isFetching ? 'Повторна спроба…' : 'Спробувати ще'}
    </button>
  )

  if (hasData) {
    return (
      <div className="request-notice" role={loading || isPaused ? 'status' : 'alert'}>
        <p>
          <strong>{title}{!loading && '.'}</strong> {loading ? '' : description}
          {!loading && ' Показуємо останні завантажені дані.'}
        </p>
        {retryButton}
      </div>
    )
  }

  return (
    <section className="empty-state" role={loading || isPaused ? 'status' : 'alert'}>
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__description">{description}</p>
      {retryButton}
    </section>
  )
}
