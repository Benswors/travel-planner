import { openDB } from 'idb'
import type { DBSchema, IDBPDatabase } from 'idb'
import type { Trip } from '../types/trip'

interface PlannerDatabase extends DBSchema {
  trips: {
    key: string
    value: Trip
  }
}

export async function withTripDatabase<T>(
  action: (database: IDBPDatabase<PlannerDatabase>) => Promise<T>,
): Promise<T> {
  if (typeof indexedDB === 'undefined') {
    throw new Error('Браузер не підтримує локальне сховище подорожей.')
  }

  let database: IDBPDatabase<PlannerDatabase> | undefined

  try {
    database = await openDB<PlannerDatabase>('travel-planner', 1, {
      upgrade(db) {
        db.createObjectStore('trips', { keyPath: 'id' })
      },
    })

    return await action(database)
  } catch (error) {
    if (error instanceof DOMException) {
      const message = error.name === 'QuotaExceededError'
        ? 'У браузері недостатньо місця для збереження подорожі.'
        : 'Локальне сховище недоступне. Перевір дозволи браузера і повтори спробу.'
      throw new Error(message, { cause: error })
    }

    throw error
  } finally {
    database?.close()
  }
}
