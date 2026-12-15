import 'server-only'

import config from '@payload-config'
import { cache } from 'react'
import { getPayload } from 'payload'

import type { Locale } from '@/i18n/routing'

export const getPayloadClient = cache(() => getPayload({ config }))

const published = { _status: { equals: 'published' } } as const

export const getSiteSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', locale, depth: 0 })
})

export const getHome = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'home', locale, depth: 1 })
})

export const getLegal = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'legal', locale, depth: 0 })
})

export const getDevelopments = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'developments',
    locale,
    where: published,
    sort: 'order',
    depth: 0,
    limit: 50,
  })
  return docs
})

export const getDevelopment = cache(async (locale: Locale, slug: string) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'developments',
    locale,
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 2,
    limit: 1,
  })
  return docs[0] ?? null
})

export const getFindings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'findings',
    locale,
    where: { and: [published, { featured: { equals: true } }] },
    sort: 'order',
    depth: 1,
    limit: 24,
  })
  return docs
})

export const getPublications = cache(async (locale: Locale, limit = 100) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'publications',
    locale,
    where: published,
    sort: '-year',
    depth: 1,
    limit,
  })
  return docs
})

export const getTeam = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'team', locale, sort: 'order', depth: 1, limit: 20 })
  return docs
})
