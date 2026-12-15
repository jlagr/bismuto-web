import path from 'path'
import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Archivo', plural: 'Medios' },
  admin: { group: 'Contenido', defaultColumns: ['filename', 'alt', 'imageConsent'] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isAdmin },
  upload: {
    // En el contenedor es /app/media, montado como volumen persistente.
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/*', 'application/pdf'],
    focalPoint: true,
  },
  fields: [
    {
      name: 'alt',
      label: 'Texto alternativo',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'Describe la imagen para personas con lector de pantalla.' },
    },
    { name: 'credits', label: 'Créditos / fuente y licencia', type: 'text' },
    {
      name: 'imageConsent',
      label: 'Hay consentimiento de las personas que aparecen',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Obligatorio confirmar antes de publicar fotos con personas identificables (plan §4.2).',
      },
    },
  ],
}
