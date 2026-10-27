const BASE = import.meta.env.VITE_API_URL;

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown }

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  if (!BASE) throw new Error('Не задан VITE_API_URL в переменных среды')

  const { body, ...init } = options;

  if (body !== undefined) {
    init.headers = {
      "Content-Type": "application/json",
      ...init.headers
    }
  }

  const response = await fetch(`${BASE}/${path}`, {
    ...init,
    body: JSON.stringify(body),
  })

  if (!response.ok) throw new Error(`http error: status ${response.status}`)

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}