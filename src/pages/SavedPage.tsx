import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import SavedCityCard from '../components/SavedCityCard'
import { useSavedCitiesStore } from '../stores/savedCities'

export default function SavedPage() {
  const cityIds = useSavedCitiesStore((state) => state.cityIds)

  return (
    <div className="container page">
      <PageHeader
        title="Збережені міста"
        description="Напрямки, до яких хочеться повернутися."
      />
      {cityIds.length ? (
        <div className="city-grid">
          {cityIds.map((cityId) => (
            <SavedCityCard key={cityId} cityId={cityId} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Ще немає збережених міст"
          description="Знаходь цікаві напрямки для майбутніх поїздок."
          linkTo="/destinations"
          linkLabel="Переглянути міста"
        />
      )}
    </div>
  )
}
