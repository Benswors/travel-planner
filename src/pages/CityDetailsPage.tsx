import EmptyState from '../components/EmptyState'

export default function CityDetailsPage() {
  return (
    <div className="container page">
      <EmptyState
        title="Місто не знайдено"
        description="Оберіть інший напрямок у каталозі міст."
        linkTo="/destinations"
        linkLabel="До міст"
      />
    </div>
  )
}
