import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { en } from '@payloadcms/translations/languages/en'
import { es } from '@payloadcms/translations/languages/es'

import { Content } from './collections'
import { Developments } from './collections/Developments'
import { Findings } from './collections/Findings'
import { InfoRequests } from './collections/InfoRequests'
import { Media } from './collections/Media'
import { Publications } from './collections/Publications'
import { Users } from './collections/Users'
import { Home, Legal, SiteSettings } from './globals'
import { migrations } from './migrations'
import { seedIfEmpty } from './seed/seed'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.SITE_URL || 'http://localhost:3000',
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' · Bismuto Nanomedicamentos',
      icons: [{ rel: 'icon', type: 'image/x-icon', url: '/favicon.ico' }],
    },
  },
  collections: [
    InfoRequests,
    Developments,
    Findings,
    Publications,
    ...Content,
    Media,
    Users,
  ],
  globals: [Home, SiteSettings, Legal],
  localization: {
    locales: [
      { label: 'Español', code: 'es' },
      { label: 'English', code: 'en' },
    ],
    defaultLocale: 'es',
    fallback: true,
  },
  i18n: { supportedLanguages: { es, en }, fallbackLanguage: 'es' },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // En producción las migraciones se aplican solas al arrancar. En desarrollo se usa "push".
    prodMigrations: migrations,
  }),
  // Primer arranque en un servidor nuevo: carga el contenido de la propuesta si la base está vacía.
  onInit: async (payload) => {
    if (process.env.SEED_ON_EMPTY === 'true') await seedIfEmpty(payload)
  },
  sharp,
})
