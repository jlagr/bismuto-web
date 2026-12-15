import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, publishedOrStaff } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const researchAreas = [
  { label: 'Oncología', value: 'oncology' },
  { label: 'Antimicrobiana', value: 'antimicrobial' },
  { label: 'Seguridad', value: 'safety' },
  { label: 'General', value: 'general' },
]

export const Publications: CollectionConfig = {
  slug: 'publications',
  labels: { singular: 'Publicación', plural: 'Publicaciones' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'year', 'area', '_status'],
    group: 'Ciencia',
  },
  versions: { drafts: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: '-year',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'year', label: 'Año', type: 'number', required: true, min: 1990, max: 2100 },
        { name: 'area', label: 'Área', type: 'select', required: true, options: researchAreas },
        { name: 'cancerType', label: 'Tipo de cáncer', type: 'text' },
      ],
    },
    { name: 'authors', label: 'Autores', type: 'text', required: true },
    { name: 'journal', label: 'Revista y referencia', type: 'text' },
    {
      type: 'row',
      fields: [
        { name: 'doi', label: 'DOI', type: 'text' },
        { name: 'pubmedId', label: 'PubMed ID', type: 'text' },
        { name: 'url', label: 'Otra URL', type: 'text' },
      ],
    },
    { name: 'summary', label: 'Resumen', type: 'textarea', localized: true },
    {
      name: 'license',
      label: 'Licencia del artículo',
      type: 'text',
      admin: { description: 'Consultar en Sherpa Romeo o en la revista (plan §3.3).' },
    },
    {
      name: 'canHostPdf',
      label: 'La licencia permite alojar el PDF',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'pdf',
      label: 'PDF',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: (data) => Boolean(data?.canHostPdf) },
    },
  ],
}
