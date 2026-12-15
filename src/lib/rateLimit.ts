import 'server-only'

const hits = new Map<string, number[]>()

/**
 * Límite simple en memoria: `max` envíos por `windowMs` por clave (IP).
 * En producción con varias instancias conviene moverlo a Redis/Upstash o al WAF de Cloudflare.
 */
export function rateLimit(key: string, max = 3, windowMs = 60_000): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) {
    hits.set(key, recent)
    return false
  }
  recent.push(now)
  hits.set(key, recent)
  return true
}
