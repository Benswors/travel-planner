import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SavedCitiesState {
  cityIds: number[]
  toggleCity: (id: number) => void
  removeCity: (id: number) => void
}

export const useSavedCitiesStore = create<SavedCitiesState>()(
  persist(
    (set) => ({
      cityIds: [],
      toggleCity: (id) => set((state) => ({
        cityIds: state.cityIds.includes(id)
          ? state.cityIds.filter((cityId) => cityId !== id)
          : [id, ...state.cityIds],
      })),
      removeCity: (id) => set((state) => ({
        cityIds: state.cityIds.filter((cityId) => cityId !== id),
      })),
    }),
    {
      name: 'travel-planner:saved-cities',
      partialize: (state) => ({ cityIds: state.cityIds }),
      merge: (persistedState, currentState) => {
        const saved = persistedState as Partial<SavedCitiesState> | undefined
        const ids = Array.isArray(saved?.cityIds) ? saved.cityIds : []

        return {
          ...currentState,
          cityIds: [...new Set(ids.filter((id) =>
            typeof id === 'number' && Number.isSafeInteger(id) && id > 0,
          ))],
        }
      },
    },
  ),
)
