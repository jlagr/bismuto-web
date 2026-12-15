import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BrandText } from '@/components/BrandText'
import type { Locale } from '@/i18n/routing'
import { getLegal } from '@/lib/payload'

export const revalidate = 3600

const pages = {
  'aviso-de-privacidad': { field: 'privacyNotice', key: 'privacy' },
  'terminos-de-uso': { field: 'terms', key: 'terms' },
  'aviso-sanitario': { field: 'sanitaryPage', key: 'sanitary' },
} as const

type Params = { params: Promise<{ locale: Locale; page: string }> }

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, page } = await params
  const def = pages[page as keyof typeof pages]
  if (!def) return {}
  const t = await getTranslations({ locale, namespace: 'legal' })
  return { title: t(def.key) }
}

export default async function LegalPage({ params }: Params) {
  const { locale, page } = await params
  const def = pages[page as keyof typeof pages]
  if (!def) notFound()
  setRequestLocale(locale)
  const [t, legal] = await Promise.all([getTranslations('legal'), getLegal(locale)])
  const text = legal[def.field]

  return (
    <div className="wrap">
      <article className="prose-page">
        <h1>{t(def.key)}</h1>
        <p>{text ? <BrandText text={text} /> : t('pending')}</p>
      </article>
    </div>
  )
}
