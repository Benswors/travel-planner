import EmptyState from '../components/EmptyState'

export default function TripDetailsPage() {
  return (
    <div className="container page">
      <EmptyState
        title="Подорож не знайдено"
        description="Перевір список своїх подорожей."
        linkTo="/trips"
        linkLabel="До подорожей"
      />
    </div>
  )
}
