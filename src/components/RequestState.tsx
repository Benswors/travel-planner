interface RequestStateProps {
  isPending: boolean
  isPaused: boolean
  onRetry: () => void
  loadingMessage?: string
}

export default function RequestState({
  isPending,
  isPaused,
  onRetry,
  loadingMessage = 'Отримуємо інформацію про міста.',
}: RequestStateProps) {
  const title = isPaused
    ? 'Немає з’єднання'
    : isPending
      ? 'Завантаження…'
      : 'Не вдалося завантажити дані'

  return (
    <section
      className="empty-state"
      role={isPending || isPaused ? 'status' : 'alert'}
    >
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__description">
        {isPaused
          ? 'Завантаження продовжиться після відновлення з’єднання.'
          : isPending
            ? loadingMessage
            : 'Перевір з’єднання з інтернетом і повтори спробу.'}
      </p>
      {!isPending && !isPaused && (
        <button
          className="button button--primary"
          type="button"
          onClick={onRetry}
        >
          Спробувати ще
        </button>
      )}
    </section>
  )
}
