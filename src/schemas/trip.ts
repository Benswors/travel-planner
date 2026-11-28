import { z } from 'zod'
import { tripDuration } from '../utils/tripDates'

export function createTripSchema(minimumDays = 1) {
  return z.object({
    name: z.string().trim()
      .min(1, 'Вкажи назву подорожі.')
      .max(80, 'Назва має містити до 80 символів.'),
    startDate: z.iso.date({ error: 'Обери коректну дату початку.' }),
    endDate: z.iso.date({ error: 'Обери коректну дату завершення.' }),
  }).refine((input) => input.endDate >= input.startDate, {
    path: ['endDate'],
    message: 'Дата завершення має бути не раніше дати початку.',
  }).refine((input) => tripDuration(input.startDate, input.endDate) >= minimumDays, {
    path: ['endDate'],
    message: 'Тривалість подорожі має охоплювати всі заплановані зупинки.',
  })
}
