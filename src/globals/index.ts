import type { GlobalConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configuración del sitio',
  admin: { group: 'Administración' },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contacto',
          fields: [
            { name: 'email', label: 'Correo público', type: 'email', required: true },
            { name: 'responseTime', label: 'Tiempo de respuesta', type: 'text', localized: true },
            { name: 'phone', label: 'Teléfono', type: 'text', admin: { description: 'Vacío = "Por confirmar".' } },
            { name: 'whatsapp', label: 'WhatsApp (solo dígitos, con lada)', type: 'text' },
            { name: 'address', label: 'Dirección', type: 'textarea', localized: true },
            { name: 'mapEmbedUrl', label: 'URL de inserción del mapa', type: 'text' },
            {
              name: 'notificationEmail',
              label: 'Correo que recibe las solicitudes',
              type: 'email',
              admin: { description: 'Si está vacío, se usa el correo público.' },
            },
          ],
        },
        {
          label: 'Redes',
          fields: [
            {
              name: 'social',
              label: 'Redes sociales',
              type: 'array',
              fields: [
                { name: 'network', label: 'Red', type: 'text', required: true },
                { name: 'url', label: 'URL', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Aviso sanitario',
          fields: [
            {
              name: 'sanitaryNotice',
              label: 'Aviso sanitario (pie de página)',
              type: 'textarea',
              localized: true,
              admin: { description: 'Opcional. Si se deja vacío, no se muestra en el pie de página.' },
            },
            {
              name: 'researchDisclaimer',
              label: 'Aviso en Investigación',
              type: 'textarea',
              required: true,
              localized: true,
            },
            {
              name: 'developmentDisclaimer',
              label: 'Aviso en fichas de desarrollo',
              type: 'textarea',
              required: true,
              localized: true,
            },
          ],
        },
      ],
    },
  ],
}

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Página de inicio',
  admin: { group: 'Contenido' },
  access: { read: anyone, update: isStaff },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            { name: 'heroBadge', label: 'Etiqueta', type: 'text', localized: true },
            { name: 'heroTitle', label: 'Título (antes del resaltado)', type: 'text', required: true, localized: true },
            { name: 'heroHighlight', label: 'Texto resaltado', type: 'text', localized: true },
            { name: 'heroTitleEnd', label: 'Título (después del resaltado)', type: 'text', localized: true },
            {
              name: 'heroLead',
              label: 'Texto',
              type: 'textarea',
              localized: true,
              admin: { description: '"Bismuto Nanomedicamentos" se resalta automáticamente.' },
            },
            { name: 'heroImage', label: 'Imagen (fondo negro)', type: 'upload', relationTo: 'media' },
            {
              name: 'stats',
              label: 'Contadores',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'value', label: 'Valor', type: 'text', required: true },
                { name: 'suffix', label: 'Sufijo', type: 'text', localized: true },
                { name: 'label', label: 'Descripción', type: 'text', required: true, localized: true },
              ],
            },
          ],
        },
        {
          label: 'Nanomedicina',
          fields: [
            { name: 'nanoEyebrow', label: 'Antetítulo', type: 'text', localized: true },
            { name: 'nanoTitle', label: 'Título', type: 'text', localized: true },
            { name: 'nanoLead', label: 'Texto', type: 'textarea', localized: true },
            { name: 'nanoImage', label: 'Imagen principal', type: 'upload', relationTo: 'media' },
            { name: 'nanoBubble', label: 'Imagen circular', type: 'upload', relationTo: 'media' },
            {
              name: 'nanoPoints',
              label: 'Puntos clave',
              type: 'array',
              maxRows: 4,
              fields: [
                {
                  name: 'icon',
                  label: 'Icono',
                  type: 'select',
                  defaultValue: 'target',
                  options: ['target', 'drop', 'atom', 'shield', 'layers'],
                },
                { name: 'title', label: 'Título', type: 'text', required: true, localized: true },
                { name: 'text', label: 'Texto', type: 'text', localized: true },
              ],
            },
          ],
        },
        {
          label: 'Líneas de investigación',
          fields: [
            { name: 'areasTitle', label: 'Título', type: 'text', localized: true },
            {
              name: 'areas',
              label: 'Líneas',
              type: 'array',
              maxRows: 3,
              fields: [
                { name: 'badge', label: 'Etiqueta', type: 'text', localized: true },
                { name: 'title', label: 'Título', type: 'text', required: true, localized: true },
                { name: 'text', label: 'Texto', type: 'textarea', localized: true },
                { name: 'image', label: 'Imagen', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
        {
          label: 'Trayectoria y equipo',
          fields: [
            { name: 'timelineTitle', label: 'Título de trayectoria', type: 'text', localized: true },
            {
              name: 'timeline',
              label: 'Hitos',
              type: 'array',
              fields: [
                { name: 'year', label: 'Año', type: 'text', required: true },
                { name: 'text', label: 'Hito', type: 'text', required: true, localized: true },
              ],
            },
            { name: 'teamTitle', label: 'Título de equipo', type: 'text', localized: true },
            { name: 'teamLead', label: 'Texto de equipo', type: 'textarea', localized: true },
            { name: 'teamImages', label: 'Fotos del equipo (3)', type: 'upload', relationTo: 'media', hasMany: true, maxRows: 3 },
          ],
        },
        {
          label: 'Llamado a la acción',
          fields: [
            { name: 'ctaTitle', label: 'Título', type: 'text', localized: true },
            { name: 'ctaText', label: 'Texto', type: 'textarea', localized: true },
          ],
        },
      ],
    },
  ],
}

export const Legal: GlobalConfig = {
  slug: 'legal',
  label: 'Textos legales',
  admin: { group: 'Administración' },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'privacyNotice', label: 'Aviso de privacidad', type: 'textarea', localized: true },
    { name: 'terms', label: 'Términos de uso', type: 'textarea', localized: true },
    { name: 'sanitaryPage', label: 'Aviso sanitario (página)', type: 'textarea', localized: true },
  ],
}
