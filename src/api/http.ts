export class HttpError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message)
    this.name = 'HttpError'
  }
}

export async function http<T>(url: URL, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    const message = response.status === 429
      ? 'Забагато запитів. Спробуй ще раз трохи пізніше.'
      : 'Не вдалося завантажити дані. Спробуй ще раз.'

    throw new HttpError(response.status, message)
  }

  return response.json() as Promise<T>
}
