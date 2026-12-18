import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getSiteSettings } from '@/lib/payload'

import { Brand, BrandText } from './BrandText'

export async function Footer({ locale }: { locale: Locale }) {
  const [t, nav, settings] = await Promise.all([
    getTranslations({ locale, namespace: 'footer' }),
    getTranslations({ locale, namespace: 'nav' }),
    getSiteSettings(locale),
  ])

  return (
    <footer className="s-footer">
      <div className="wrap">
        <div className="f-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="f-logo" src="/brand/logo-negativo.svg" alt="Bismuto Nanomedicamentos" width={192} height={76} />
            <p style={{ marginTop: 16, maxWidth: 300 }}>
              <Brand /> {t('tagline')}
            </p>
          </div>
          <div>
            <h2>{t('site')}</h2>
            <ul>
              <li><Link href="/#nosotros">{nav('about')}</Link></li>
              <li><Link href="/#nanomedicina">{nav('nanomedicine')}</Link></li>
              <li><Link href="/#investigacion">{nav('research')}</Link></li>
              <li><Link href="/desarrollos">{nav('developments')}</Link></li>
              <li><Link href="/publicaciones">{nav('publications')}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t('info')}</h2>
            <ul>
              <li><Link href="/contacto">{nav('contact')}</Link></li>
              <li><Link href="/legal/aviso-de-privacidad">{t('privacy')}</Link></li>
              <li><Link href="/legal/terminos-de-uso">{t('terms')}</Link></li>
              <li><Link href="/legal/aviso-sanitario">{t('sanitary')}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t('contact')}</h2>
            <ul>
              <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
              <li>{settings.phone ? <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a> : t('phonePending')}</li>
              <li style={{ whiteSpace: 'pre-line' }}>{settings.address || '—'}</li>
            </ul>
          </div>
        </div>
        {settings.sanitaryNotice && (
          <div className="f-sanitario">
            <BrandText text={settings.sanitaryNotice} />
          </div>
        )}
        <div className="f-legal">
          <span>
            © {new Date().getFullYear()} <Brand />
          </span>
          <span>
            <Link href="/legal/aviso-de-privacidad">{t('privacy')}</Link> ·{' '}
            <Link href="/legal/terminos-de-uso">{t('terms')}</Link> ·{' '}
            <Link href="/legal/aviso-sanitario">{t('sanitary')}</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
