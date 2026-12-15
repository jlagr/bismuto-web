import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, publishedOrStaff } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { researchAreas } from './Publications'

export const Findings: CollectionConfig = {
  slug: 'findings',
  labels: { singular: 'Hallazgo', plural: 'Hallazgos' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'model', 'value', 'year', '_status'],
    group: 'Ciencia',
    description:
      'Datos de evidencia reutilizables. Cada dato debe indicar modelo, año y publicación (plan §3.2).',
  },
  versions: { drafts: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', label: 'Título (p. ej. "Cáncer de mama")', type: 'text', required: true, localized: true },
    {
      type: 'row',
      fields: [
        { name: 'area', label: 'Área', type: 'select', required: true, options: researchAreas },
        {
          name: 'model',
          label: 'Modelo',
          type: 'select',
          required: true,
          options: [
            { label: 'In vitro', value: 'in-vitro' },
            { label: 'Modelo murino', value: 'murine' },
            { label: 'Otro', value: 'other' },
          ],
        },
        { name: 'year', label: 'Año', type: 'number', required: true },
      ],
    },
    { name: 'cellLine', label: 'Células / modelo', type: 'text', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'value', label: 'Dato destacado', type: 'text', required: true, localized: true },
        { name: 'valueSuffix', label: 'Complemento del dato (p. ej. "a 25 µM")', type: 'text', localized: true },
      ],
    },
    { name: 'description', label: 'Descripción', type: 'textarea', required: true, localized: true },
    {
      name: 'publication',
      label: 'Publicación',
      type: 'relationship',
      relationTo: 'publications',
      admin: { description: 'Vincúlalo antes de publicar. Sin publicación, el dato se muestra sin enlace.' },
    },
    { name: 'citationLabel', label: 'Texto de la cita', type: 'text', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'featured', label: 'Mostrar en Inicio', type: 'checkbox', defaultValue: true },
        { name: 'order', label: 'Orden', type: 'number', defaultValue: 0 },
      ],
    },
  ],
}
