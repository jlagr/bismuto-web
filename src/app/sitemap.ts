import type { MetadataRoute } from 'next'

import { getDevelopments } from '@/lib/payload'

// Se genera al pedirlo (no en el build), porque consulta la base de datos.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || 'http://localhost:3000'
  const developments = await getDevelopments('es')
  const paths = [
    '/',
    '/desarrollos',
    '/publicaciones',
    '/contacto',
    '/legal/aviso-de-privacidad',
    '/legal/terminos-de-uso',
    '/legal/aviso-sanitario',
    ...developments.map((d) => `/desarrollos/${d.slug}`),
  ]
  return paths.map((p) => ({
    url: `${base}${p === '/' ? '' : p}`,
    alternates: { languages: { es: `${base}${p === '/' ? '' : p}`, en: `${base}/en${p === '/' ? '' : p}` } },
  }))
}
