import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ContactForm } from '@/components/ContactForm'
import { Icon } from '@/components/Icon'
import { MapLoader } from '@/components/MapLoader'
import type { Locale } from '@/i18n/routing'
import { getDevelopments, getSiteSettings } from '@/lib/payload'

// Lee ?desarrollo= de la URL para preseleccionar el producto: se renderiza en cada visita.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  return { title: t('eyebrow'), description: t('lead') }
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ desarrollo?: string }>
}) {
  const { locale } = await params
  const { desarrollo } = await searchParams
  setRequestLocale(locale)
  const [t, settings, developments] = await Promise.all([
    getTranslations('contact'),
    getSiteSettings(locale),
    getDevelopments(locale),
  ])
  const options = developments.map((d) => ({ id: d.id, label: `${d.name} · ${d.indication}` }))
  const preselected = options.find((o) => String(o.id) === desarrollo)?.id

  return (
    <div className="wrap contact">
      <div>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1 className="s-title">{t('title')}</h1>
        <p className="s-lead" style={{ fontSize: 16 }}>
          {t('lead')}
        </p>
        <div className="c-info">
          <div className="c-item card">
            <span className="ic"><Icon name="mail" /></span>
            <div>
              <b>{t('email')}</b>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </div>
          </div>
          <div className="c-item card">
            <span className="ic"><Icon name="phone" /></span>
            <div>
              <b>{t('phone')}</b>
              {settings.phone ? (
                <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
              ) : (
                <span>{t('numberPending')}</span>
              )}
            </div>
          </div>
          <div className="c-item card">
            <span className="ic"><Icon name="pin" /></span>
            <div>
              <b>{t('location')}</b>
              <span style={{ whiteSpace: 'pre-line' }}>{settings.address || t('addressPending')}</span>
            </div>
          </div>
        </div>
        <MapLoader src={settings.mapEmbedUrl} label={t('showMap')} pendingLabel={t('mapPending')} />
      </div>
      <ContactForm developments={options} defaultDevelopment={preselected} />
    </div>
  )
}
