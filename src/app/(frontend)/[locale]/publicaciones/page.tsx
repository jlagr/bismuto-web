import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Icon } from '@/components/Icon'
import type { Locale } from '@/i18n/routing'
import { getPublications } from '@/lib/payload'
import { publicationLinks } from '@/lib/publication'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'publications' })
  return { title: t('title'), description: t('lead') }
}

export default async function PublicationsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, publications] = await Promise.all([getTranslations(), getPublications(locale)])

  const jsonLd = publications.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: p.title,
    author: p.authors,
    datePublished: String(p.year),
    ...(p.doi ? { sameAs: `https://doi.org/${p.doi}` } : {}),
  }))

  return (
    <section className="sec">
      <div className="wrap">
        <p className="eyebrow">{t('home.pubsEyebrow')}</p>
        <h1 className="s-title">{t('home.pubsTitle')}</h1>
        <p className="s-lead">{t('publications.lead')}</p>
        <div className="pubs">
          {publications.map((p) => (
            <article className="pub card" key={p.id}>
              <span className="y">{p.year}</span>
              <div>
                <h2 style={{ font: '600 16px/1.35 var(--font-body)', color: 'var(--color-ink)' }}>{p.title}</h2>
                <p className="j">
                  {p.authors}
                  {p.journal && ` · ${p.journal}`}
                </p>
                {p.summary && <p className="j" style={{ marginTop: 8 }}>{p.summary}</p>}
              </div>
              <div className="acts">
                {publicationLinks(p).map((l) => (
                  <a key={l.kind} className="icon-btn" href={l.href} target="_blank" rel="noopener noreferrer">
                    <Icon name={l.kind === 'pdf' ? 'doc' : 'link'} />
                    {l.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </section>
  )
}
