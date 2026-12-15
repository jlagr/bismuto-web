import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const base = process.env.SITE_URL || 'http://localhost:3000'
  // Mientras ALLOW_INDEXING no sea "true" (staging/desarrollo), se bloquea a los buscadores.
  if (process.env.ALLOW_INDEXING !== 'true') return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }, sitemap: `${base}/sitemap.xml` }
}
