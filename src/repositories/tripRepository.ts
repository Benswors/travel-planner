import { createTripStopSchema } from '../schemas/tripStop'
import { createTripSchema } from '../schemas/trip'
import { tripDuration } from '../utils/tripDates'
import { withTripDatabase } from '../storage/tripDatabase'
import type { Trip, TripInput, TripStopInput } from '../types/trip'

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

function findStopIndex(trip: Trip, stopId: string): number {
  const index = trip.stops.findIndex((stop) => stop.id === stopId)
  if (index === -1) throw new Error('Зупинку не знайдено. Онови сторінку.')
  return index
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
    return changeTrip(id, (trip) => {
      const minimumDays = Math.max(1, ...trip.stops.map((stop) => stop.day))
      const parsed = createTripSchema(minimumDays).safeParse(input)
      if (!parsed.success) throw new Error(parsed.error.issues[0].message)
      return { ...trip, ...parsed.data }
    })
  },

  addStop(id: string, input: TripStopInput): Promise<Trip> {
    return changeTrip(id, (trip) => {
      const maximumDay = tripDuration(trip.startDate, trip.endDate)
      const parsed = createTripStopSchema(maximumDay).safeParse(input)
      if (!parsed.success) throw new Error(parsed.error.issues[0].message)

      return {
        ...trip,
        stops: [...trip.stops, { ...parsed.data, id: crypto.randomUUID() }],
      }
    })
  },

  updateStop(id: string, stopId: string, input: TripStopInput): Promise<Trip> {
    return changeTrip(id, (trip) => {
      const index = findStopIndex(trip, stopId)
      const maximumDay = tripDuration(trip.startDate, trip.endDate)
      const parsed = createTripStopSchema(maximumDay).safeParse(input)
      if (!parsed.success) throw new Error(parsed.error.issues[0].message)

      const stops = [...trip.stops]
      stops[index] = { ...parsed.data, id: stopId }
      return { ...trip, stops }
    })
  },

  deleteStop(id: string, stopId: string): Promise<Trip> {
    return changeTrip(id, (trip) => {
      findStopIndex(trip, stopId)
      return { ...trip, stops: trip.stops.filter((stop) => stop.id !== stopId) }
    })
  },

  moveStop(id: string, stopId: string, direction: -1 | 1): Promise<Trip> {
    return changeTrip(id, (trip) => {
      const index = findStopIndex(trip, stopId)
      const target = index + direction
      if ((direction !== -1 && direction !== 1) || target < 0 || target >= trip.stops.length) {
        throw new Error('Неможливо перемістити зупинку за межі маршруту.')
      }

      const stops = [...trip.stops]
      ;[stops[index], stops[target]] = [stops[target], stops[index]]
      return { ...trip, stops }
    })
  },

  delete(id: string): Promise<void> {
    return withTripDatabase((database) => database.delete('trips', id))
  },
}
