import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff } from '../access'

export const interestTypes = [
  { label: 'Médico / profesional de salud', value: 'physician' },
  { label: 'Institución de salud', value: 'institution' },
  { label: 'Distribuidor', value: 'distributor' },
  { label: 'Investigador', value: 'researcher' },
  { label: 'Inversionista', value: 'investor' },
  { label: 'Paciente / público', value: 'public' },
  { label: 'Medios', value: 'media' },
] as const

export type InterestType = (typeof interestTypes)[number]['value']

export const InfoRequests: CollectionConfig = {
  slug: 'info-requests',
  labels: { singular: 'Solicitud de información', plural: 'Solicitudes de información' },
  admin: {
    useAsTitle: 'folio',
    defaultColumns: ['folio', 'name', 'interestType', 'development', 'status', 'createdAt'],
    group: 'Contacto',
    listSearchableFields: ['folio', 'name', 'email', 'organization'],
  },
  // El público envía solicitudes solo mediante la acción del formulario (con validación y anti-spam),
  // no por la API REST.
  access: { create: isAdmin, read: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: '-createdAt',
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== 'create' || data.folio) return data
        const year = new Date().getFullYear()
        const { totalDocs } = await req.payload.count({
          collection: 'info-requests',
          where: { folio: { like: `BIS-${year}-` } },
          req,
        })
        data.folio = `BIS-${year}-${String(totalDocs + 1).padStart(4, '0')}`
        return data
      },
    ],
  },
  fields: [
    {
      name: 'folio',
      label: 'Folio',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'status',
      label: 'Estado',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Nuevo', value: 'new' },
        { label: 'En seguimiento', value: 'in-progress' },
        { label: 'Cerrado', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'internalNotes', label: 'Notas internas', type: 'textarea', admin: { position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Nombre', type: 'text', required: true },
        { name: 'email', label: 'Correo', type: 'email', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'phone', label: 'Teléfono', type: 'text' },
        { name: 'organization', label: 'Organización', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'interestType',
          label: 'Tipo de interesado',
          type: 'select',
          required: true,
          options: [...interestTypes],
        },
        { name: 'development', label: 'Desarrollo de interés', type: 'relationship', relationTo: 'developments' },
      ],
    },
    { name: 'message', label: 'Mensaje', type: 'textarea', required: true },
    { name: 'privacyConsent', label: 'Aceptó el aviso de privacidad', type: 'checkbox', required: true },
    {
      type: 'row',
      fields: [
        { name: 'locale', label: 'Idioma', type: 'text' },
        { name: 'source', label: 'Página de origen', type: 'text' },
      ],
    },
  ],
}
