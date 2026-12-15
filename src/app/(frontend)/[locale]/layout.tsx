import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { routing } from '@/i18n/routing'
import { buildWithoutDb } from '@/lib/buildFlags'

import '../globals.css'

const montserrat = Montserrat({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-montserrat' })
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter' })

export function generateStaticParams() {
  if (buildWithoutDb) return []
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  const base = process.env.SITE_URL || 'http://localhost:3000'
  return {
    metadataBase: new URL(base),
    title: { default: t('title'), template: '%s · Bismuto Nanomedicamentos' },
    description: t('description'),
    icons: { icon: '/brand/logo.svg' },
    openGraph: { siteName: 'Bismuto Nanomedicamentos', locale, type: 'website' },
    alternates: { languages: { es: '/', en: '/en' } },
    // No indexar mientras el sitio esté en desarrollo.
    robots: process.env.ALLOW_INDEXING === 'true' ? undefined : { index: false, follow: false },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'nav' })

  return (
    <html lang={locale} className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <NextIntlClientProvider>
          <a className="skip-link" href="#contenido">
            {t('skip')}
          </a>
          <Header />
          <main id="contenido">{children}</main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
