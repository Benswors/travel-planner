import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

export default function TripsPage() {
  return (
    <div className="container page">
      <PageHeader
        title="Мої подорожі"
        description="Дати, напрямки та план твоєї поїздки."
      />
      <EmptyState
        title="Твоя наступна подорож попереду"
        description="Почни з вибору міста, яке хочеш відвідати."
        linkTo="/destinations"
        linkLabel="Обрати місто"
      />
    </div>
  )
}
