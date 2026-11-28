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

  const database = await openDB<PlannerDatabase>('travel-planner', 1, {
    upgrade(db) {
      db.createObjectStore('trips', { keyPath: 'id' })
    },
  })

  try {
    return await action(database)
  } finally {
    database.close()
  }
}
