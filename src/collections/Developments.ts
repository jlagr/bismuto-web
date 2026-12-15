import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, publishedOrStaff } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { slugFrom } from '../hooks/slug'

export const developmentForms = [
  { label: 'Hidrogel', value: 'hydrogel' },
  { label: 'Óvulo', value: 'ovule' },
  { label: 'Membrana', value: 'membrane' },
  { label: 'Nebulizador', value: 'nebulizer' },
  { label: 'Ungüento', value: 'ointment' },
  { label: 'Enjuague', value: 'rinse' },
] as const

export const developmentStages = [
  { label: 'Investigación básica', value: 'basic' },
  { label: 'Preclínica', value: 'preclinical' },
  { label: 'Registro en trámite', value: 'registration' },
  { label: 'Disponible', value: 'available' },
] as const

export const Developments: CollectionConfig = {
  slug: 'developments',
  labels: { singular: 'Desarrollo', plural: 'Desarrollos' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'indication', 'stage', '_status'],
    group: 'Ciencia',
    description:
      'Fichas informativas. Sin precios ni llamados de compra: el estatus regulatorio se muestra siempre (plan §3.1).',
  },
  versions: { drafts: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'name', label: 'Nombre', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      label: 'Slug (URL)',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [slugFrom('name')] },
    },
    { name: 'order', label: 'Orden', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    { name: 'indication', label: 'Indicación en investigación', type: 'text', required: true, localized: true },
    { name: 'tagline', label: 'Subtítulo de la ficha', type: 'text', localized: true },
    { name: 'summary', label: 'Resumen (tarjeta)', type: 'textarea', required: true, localized: true },
    { name: 'description', label: 'Descripción (ficha)', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'form', label: 'Forma farmacéutica', type: 'select', required: true, options: [...developmentForms] },
        {
          name: 'stage',
          label: 'Etapa',
          type: 'select',
          required: true,
          defaultValue: 'registration',
          options: [...developmentStages],
        },
      ],
    },
    {
      name: 'regulatoryStatus',
      label: 'Estatus regulatorio (texto visible)',
      type: 'text',
      required: true,
      localized: true,
      defaultValue: 'Registro sanitario en trámite',
    },
    {
      name: 'specs',
      label: 'Especificaciones',
      type: 'array',
      fields: [
        { name: 'label', label: 'Etiqueta', type: 'text', required: true, localized: true },
        { name: 'value', label: 'Valor', type: 'text', required: true, localized: true },
      ],
    },
    { name: 'images', label: 'Galería', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'publications',
      label: 'Publicaciones relacionadas',
      type: 'relationship',
      relationTo: 'publications',
      hasMany: true,
    },
    {
      name: 'findings',
      label: 'Hallazgos relacionados',
      type: 'relationship',
      relationTo: 'findings',
      hasMany: true,
    },
  ],
}
