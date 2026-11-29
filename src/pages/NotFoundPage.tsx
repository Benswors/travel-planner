import EmptyState from '../components/EmptyState'

export default function NotFoundPage() {
  return (
    <div className="container page">
      <title>Сторінку не знайдено | Travel Planner</title>
      <EmptyState
        title="Сторінку не знайдено"
        description="Можливо, адреса змінилася. Обери новий напрямок."
        linkTo="/destinations"
        linkLabel="На головну"
      />
    </div>
  )
}
