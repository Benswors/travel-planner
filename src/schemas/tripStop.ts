import { z } from 'zod'

export function createTripStopSchema(maximumDay: number) {
  return z.object({
    cityId: z.number({ error: 'Обери місто.' }).int().positive('Обери місто.'),
    day: z.number({ error: 'Вкажи номер дня.' }).int('Вкажи цілий номер дня.')
      .min(1, 'День має бути не менше 1.')
      .max(maximumDay, `Обери день від 1 до ${maximumDay}.`),
    note: z.string().trim().max(500, 'Нотатка має містити до 500 символів.'),
  })
}
