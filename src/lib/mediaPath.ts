/** Payload devuelve URLs absolutas (serverURL); next/image trabaja con rutas locales. */
export function mediaPath(url: string): string {
  if (url.startsWith('/')) return url
  try {
    const u = new URL(url)
    return `${u.pathname}${u.search}`
  } catch {
    return url
  }
}
