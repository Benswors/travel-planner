export class HttpError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message)
    this.name = 'HttpError'
  }
}

export async function http<T>(url: URL, signal?: AbortSignal): Promise<T> {
  try {
    const response = await fetch(url, { signal })

    if (!response.ok) {
      const message = response.status === 429
        ? 'Забагато запитів. Спробуй ще раз трохи пізніше.'
        : 'Не вдалося завантажити дані. Спробуй ще раз.'

      throw new HttpError(response.status, message)
    }

    return await response.json() as T
  } catch (error) {
    if (signal?.aborted || error instanceof HttpError) throw error

    if (error instanceof SyntaxError) {
      throw new Error(
        'Сервіс повернув некоректні дані. Спробуй ще раз пізніше.',
        { cause: error },
      )
    }

    throw new Error(
      'Не вдалося з’єднатися із сервісом. Перевір інтернет і повтори спробу.',
      { cause: error },
    )
  }
}
