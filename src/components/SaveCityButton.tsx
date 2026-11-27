import { Heart } from 'lucide-react'
import { useSavedCitiesStore } from '../stores/savedCities'
import type { City } from '../types/city'

interface SaveCityButtonProps {
  city: Pick<City, 'id' | 'name'>
}

export default function SaveCityButton({ city }: SaveCityButtonProps) {
  const isSaved = useSavedCitiesStore((state) => state.cityIds.includes(city.id))
  const toggleCity = useSavedCitiesStore((state) => state.toggleCity)

  return (
    <button
      className="city-card__save"
      type="button"
      aria-label={`${isSaved ? 'Прибрати зі збережених' : 'Зберегти'}: ${city.name}`}
      aria-pressed={isSaved}
      onClick={() => toggleCity(city.id)}
    >
      <Heart
        size={23}
        strokeWidth={1.7}
        fill={isSaved ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  )
}
