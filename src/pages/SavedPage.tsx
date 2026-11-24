import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

export default function SavedPage() {
  return (
    <div className="container page">
      <PageHeader
        title="Збережені міста"
        description="Напрямки, до яких хочеться повернутися."
      />
      <EmptyState
        title="Ще немає збережених міст"
        description="Знаходь цікаві напрямки для майбутніх поїздок."
        linkTo="/destinations"
        linkLabel="Переглянути міста"
      />
    </div>
  )
}
