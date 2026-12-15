import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Disclaimer } from '@/components/Disclaimer'
import { Gallery, type GalleryImage } from '@/components/Gallery'
import { Icon } from '@/components/Icon'
import { developmentStages } from '@/collections/Developments'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { getDevelopment, getDevelopments, getSiteSettings } from '@/lib/payload'
import { buildWithoutDb } from '@/lib/buildFlags'
import { mediaPath } from '@/lib/mediaPath'
import { publicationLinks } from '@/lib/publication'
import type { Media, Publication } from '@/payload-types'

export const revalidate = 3600

export async function generateStaticParams() {
  if (buildWithoutDb) return []
  const developments = await getDevelopments(routing.defaultLocale)
  return developments.map((d) => ({ slug: d.slug }))
}

type Params = { params: Promise<{ locale: Locale; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  const d = await getDevelopment(locale, slug)
  if (!d) return {}
  return { title: d.name, description: d.summary }
}

export default async function DevelopmentPage({ params }: Params) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [t, d, settings] = await Promise.all([getTranslations(), getDevelopment(locale, slug), getSiteSettings(locale)])
  if (!d) notFound()

  const images: GalleryImage[] = (d.images ?? [])
    .filter((m): m is Media => typeof m === 'object' && Boolean(m?.url))
    .map((m) => ({ url: mediaPath(m.url as string), alt: m.alt }))
  const pubs = (d.publications ?? []).filter((p): p is Publication => typeof p === 'object')
  const pdf = pubs.map((p) => publicationLinks(p).find((l) => l.kind === 'pdf')).find(Boolean)
  const stageIndex = developmentStages.findIndex((s) => s.value === d.stage)

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">{t('nav.home')}</Link>/<Link href="/desarrollos">{t('nav.developments')}</Link>/
        <span aria-current="page">{d.name}</span>
      </nav>
      <div className="pd">
        <Gallery images={images} />
        <div>
          <span className="badge badge-status">{d.regulatoryStatus}</span>
          <h1>{d.name}</h1>
          {d.tagline && <p className="ind">{d.tagline}</p>}
          <p className="intro">{d.description || d.summary}</p>
          {d.specs && d.specs.length > 0 && (
            <dl className="spec">
              {d.specs.map((s) => (
                <div key={s.id}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="stage">
            <small style={{ fontWeight: 600, color: 'var(--color-ink)' }}>{t('developments.stage')}</small>
            <div className="stage-track" aria-hidden="true">
              {developmentStages.map((s, i) => (
                <span key={s.value} className={i < stageIndex ? 'done' : i === stageIndex ? 'now' : ''} />
              ))}
            </div>
            <ol className="stage-labels" style={{ listStyle: 'none', padding: 0 }}>
              {developmentStages.map((s, i) => (
                <li key={s.value} className={i === stageIndex ? 'now' : ''} aria-current={i === stageIndex ? 'step' : undefined}>
                  {t(`stages.${s.value}`)}
                </li>
              ))}
            </ol>
          </div>
          <div className="ctas">
            <Link className="btn btn-primary" href={{ pathname: '/contacto', query: { desarrollo: String(d.id) } }}>
              {t('common.requestInfo')} <Icon name="arrow" />
            </Link>
            {pdf && (
              <a className="btn btn-ghost" href={pdf.href} target="_blank" rel="noopener noreferrer">
                <Icon name="doc" /> {t('developments.pdf')}
              </a>
            )}
          </div>
          <Disclaimer text={settings.developmentDisclaimer} />
          {pubs.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <h2 style={{ fontSize: 18, marginBottom: 12 }}>{t('developments.relatedPubs')}</h2>
              <div className="pubs" style={{ marginTop: 0 }}>
                {pubs.map((p) => (
                  <article className="pub card" key={p.id} style={{ gridTemplateColumns: '56px 1fr' }}>
                    <span className="y" style={{ fontSize: 18 }}>{p.year}</span>
                    <div>
                      <h3 style={{ fontSize: 14.5 }}>{p.title}</h3>
                      <p className="j">{p.authors}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
