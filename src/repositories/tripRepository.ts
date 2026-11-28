import { withTripDatabase } from '../storage/tripDatabase'
import type { Trip, TripInput } from '../types/trip'

async function changeTrip(
  id: string,
  change: (trip: Trip) => Trip,
): Promise<Trip> {
  return withTripDatabase(async (database) => {
    const transaction = database.transaction('trips', 'readwrite')
    const completion = transaction.done
    void completion.catch(() => {})
    const current = await transaction.store.get(id)

    if (!current) {
      await completion
      throw new Error('Подорож не знайдено.')
    }

    const updated = {
      ...change(current),
      id: current.id,
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString(),
    }

    await Promise.all([transaction.store.put(updated), completion])
    return updated
  })
}

export const tripRepository = {
  getAll(): Promise<Trip[]> {
    return withTripDatabase(async (database) => {
      const trips = await database.getAll('trips')

      return trips.sort((first, second) =>
        second.updatedAt.localeCompare(first.updatedAt)
        || first.id.localeCompare(second.id),
      )
    })
  },

  getById(id: string): Promise<Trip | null> {
    return withTripDatabase(async (database) =>
      (await database.get('trips', id)) ?? null,
    )
  },

  create(input: TripInput): Promise<Trip> {
    return withTripDatabase(async (database) => {
      const timestamp = new Date().toISOString()
      const trip: Trip = {
        id: crypto.randomUUID(),
        name: input.name.trim(),
        startDate: input.startDate,
        endDate: input.endDate,
        stops: [],
        createdAt: timestamp,
        updatedAt: timestamp,
      }

      await database.add('trips', trip)
      return trip
    })
  },

  update(id: string, input: TripInput): Promise<Trip> {
    return changeTrip(id, (trip) => ({
      ...trip,
      name: input.name.trim(),
      startDate: input.startDate,
      endDate: input.endDate,
    }))
  },

  delete(id: string): Promise<void> {
    return withTripDatabase((database) => database.delete('trips', id))
  },
}
