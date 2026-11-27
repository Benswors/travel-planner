interface RequestStateProps {
  isPending: boolean
  isPaused: boolean
  onRetry: () => void
}

export default function RequestState({
  isPending,
  isPaused,
  onRetry,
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
            ? 'Отримуємо інформацію про міста.'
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
