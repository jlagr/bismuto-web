import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Disclaimer } from '@/components/Disclaimer'
import { formIcon, Icon } from '@/components/Icon'
import { Orbit } from '@/components/Orbit'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getDevelopments, getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'developments' })
  return { title: t('title'), description: t('lead') }
}

export default async function DevelopmentsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, developments, settings] = await Promise.all([
    getTranslations(),
    getDevelopments(locale),
    getSiteSettings(locale),
  ])

  return (
    <section className="sec dev-sec" style={{ minHeight: '70vh' }}>
      <Orbit />
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <p className="eyebrow">{t('home.devEyebrow')}</p>
        <h1 className="s-title">{t('developments.title')}</h1>
        <p className="s-lead">{t('developments.lead')}</p>
        <div className="dev-grid">
          {developments.map((d) => (
            <Link className="dev" key={d.id} href={`/desarrollos/${d.slug}`}>
              <span className="ico">
                <Icon name={formIcon[d.form] ?? 'drop'} />
              </span>
              <h2 style={{ fontSize: 18 }}>{d.name}</h2>
              <span className="ind">{d.indication}</span>
              <p>{d.summary}</p>
              <div className="row">
                <span className="badge badge-dark">{t(`stages.${d.stage}`)}</span>
                <span className="more">
                  {t('common.seeSheet')} <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <Disclaimer text={settings.developmentDisclaimer} />
      </div>
    </section>
  )
}
