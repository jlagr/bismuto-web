import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff, publishedOrStaff } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { slugFrom } from '../hooks/slug'

const revalidate = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] }

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Integrante', plural: 'Equipo' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'position', 'order'], group: 'Contenido' },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: 'order',
  hooks: revalidate,
  fields: [
    { name: 'name', label: 'Nombre', type: 'text', required: true },
    { name: 'position', label: 'Cargo · especialidad', type: 'text', required: true, localized: true },
    { name: 'degree', label: 'Grado', type: 'text' },
    { name: 'photo', label: 'Retrato', type: 'upload', relationTo: 'media' },
    { name: 'bio', label: 'Semblanza', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'orcid', label: 'ORCID', type: 'text' },
        { name: 'scholar', label: 'Google Scholar', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'order', label: 'Orden', type: 'number', defaultValue: 0 },
        { name: 'pending', label: 'Datos por confirmar', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Noticia', plural: 'Noticias' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'publishedAt', '_status'], group: 'Contenido' },
  versions: { drafts: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: '-publishedAt',
  hooks: revalidate,
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      label: 'Slug (URL)',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [slugFrom('title')] },
    },
    { name: 'publishedAt', label: 'Fecha', type: 'date', admin: { position: 'sidebar' } },
    {
      name: 'category',
      label: 'Categoría',
      type: 'select',
      options: [
        { label: 'Premios', value: 'awards' },
        { label: 'Congresos', value: 'conferences' },
        { label: 'Investigación', value: 'research' },
        { label: 'Empresa', value: 'company' },
      ],
    },
    { name: 'image', label: 'Imagen', type: 'upload', relationTo: 'media' },
    { name: 'excerpt', label: 'Extracto', type: 'textarea', localized: true },
    { name: 'content', label: 'Contenido', type: 'richText', localized: true },
  ],
}

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Pregunta frecuente', plural: 'Preguntas frecuentes' },
  admin: { useAsTitle: 'question', group: 'Contenido' },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isAdmin },
  defaultSort: 'order',
  hooks: revalidate,
  fields: [
    { name: 'question', label: 'Pregunta', type: 'text', required: true, localized: true },
    { name: 'answer', label: 'Respuesta', type: 'textarea', required: true, localized: true },
    { name: 'category', label: 'Categoría', type: 'text', localized: true },
    { name: 'order', label: 'Orden', type: 'number', defaultValue: 0 },
  ],
}

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'Aliado', plural: 'Aliados' },
  admin: { useAsTitle: 'name', group: 'Contenido' },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isAdmin },
  hooks: revalidate,
  fields: [
    { name: 'name', label: 'Nombre', type: 'text', required: true },
    { name: 'logo', label: 'Logotipo', type: 'upload', relationTo: 'media' },
    { name: 'url', label: 'Sitio web', type: 'text' },
    {
      name: 'type',
      label: 'Tipo',
      type: 'select',
      options: [
        { label: 'Académico', value: 'academic' },
        { label: 'Distribuidor', value: 'distributor' },
        { label: 'Institución', value: 'institution' },
      ],
    },
    {
      name: 'logoUseAuthorized',
      label: 'Uso del logotipo autorizado',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'El logotipo solo se muestra en el sitio si está autorizado (plan §16).' },
    },
  ],
}
