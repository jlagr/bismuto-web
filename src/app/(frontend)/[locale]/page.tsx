import { getTranslations, setRequestLocale } from 'next-intl/server'

import { BrandText } from '@/components/BrandText'
import { Disclaimer } from '@/components/Disclaimer'
import { EvidenceGrid, type EvidenceItem } from '@/components/EvidenceGrid'
import { formIcon, Icon, type IconName } from '@/components/Icon'
import { MediaImage } from '@/components/MediaImage'
import { Orbit } from '@/components/Orbit'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getDevelopments, getFindings, getHome, getPublications, getSiteSettings, getTeam } from '@/lib/payload'
import { publicationLinks } from '@/lib/publication'

export const revalidate = 3600

const initials = (name: string) =>
  name
    .replace(/^(Dr|Dra|Mtro|Mtra|Lic|Ing)\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const [t, home, settings, findings, developments, team, publications] = await Promise.all([
    getTranslations(),
    getHome(locale),
    getSiteSettings(locale),
    getFindings(locale),
    getDevelopments(locale),
    getTeam(locale),
    getPublications(locale, 3),
  ])

  const evidence: EvidenceItem[] = findings.map((f) => {
    const pub = typeof f.publication === 'object' ? f.publication : null
    return {
      id: f.id,
      title: f.title,
      model: f.model,
      year: f.year,
      cellLine: f.cellLine,
      value: f.value,
      valueSuffix: f.valueSuffix,
      description: f.description,
      citation: f.citationLabel || `${t('common.publication')}, ${f.year}`,
      href: pub ? publicationLinks(pub)[0]?.href : undefined,
    }
  })

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Orbit />
        <div className="wrap">
          <div className="hero-copy">
            {home.heroBadge && <span className="badge badge-dark">{home.heroBadge}</span>}
            <h1>
              {home.heroTitle} {home.heroHighlight && <em>{home.heroHighlight}</em>} {home.heroTitleEnd}
            </h1>
            <p className="lead">
              <BrandText text={home.heroLead} />
            </p>
            <div className="ctas">
              <Link className="btn btn-cyan" href="/contacto">
                {t('common.requestInfo')} <Icon name="arrow" />
              </Link>
              <Link className="btn btn-ghost-light" href="/desarrollos">
                {t('common.seeDevelopments')}
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <MediaImage media={home.heroImage} priority sizes="(max-width: 900px) 100vw, 640px" />
          </div>
        </div>
        {home.stats && home.stats.length > 0 && (
          <div className="hero-foot">
            <div className="wrap">
              <div className="stats">
                {home.stats.map((s) => (
                  <div className="stat" key={s.id}>
                    <b>
                      {s.value}
                      {s.suffix && <span>&nbsp;{s.suffix}</span>}
                    </b>
                    <small>{s.label}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ¿Qué es la nanomedicina? */}
      <section className="sec" id="nanomedicina">
        <div className="wrap split">
          <div className="split-media">
            <div className="main">
              <MediaImage media={home.nanoImage} fill className="cover" sizes="(max-width: 900px) 100vw, 560px" />
            </div>
            {home.nanoBubble && (
              <div className="bubble">
                <MediaImage media={home.nanoBubble} fill className="cover" sizes="240px" />
              </div>
            )}
          </div>
          <div>
            {home.nanoEyebrow && <p className="eyebrow">{home.nanoEyebrow}</p>}
            <h2 className="s-title">{home.nanoTitle}</h2>
            <p className="s-lead">
              <BrandText text={home.nanoLead} />
            </p>
            <ul className="checks">
              {home.nanoPoints?.map((p) => (
                <li key={p.id}>
                  <span className="ic">
                    <Icon name={(p.icon ?? 'target') as IconName} />
                  </span>
                  <div>
                    <b>{p.title}</b>
                    <span>{p.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Líneas de investigación */}
      <section className="sec sec-soft" id="investigacion">
        <div className="wrap">
          <p className="eyebrow">{t('home.researchEyebrow')}</p>
          <h2 className="s-title">{home.areasTitle}</h2>
          <div className="areas">
            {home.areas?.map((a) => (
              <div className="area" key={a.id}>
                <MediaImage media={a.image} fill sizes="(max-width: 900px) 100vw, 400px" />
                <div className="in">
                  {a.badge && <span className="badge badge-dark">{a.badge}</span>}
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidencia */}
      <section className="sec">
        <div className="wrap">
          <EvidenceGrid
            items={evidence}
            header={
              <div>
                <p className="eyebrow">{t('home.evidenceEyebrow')}</p>
                <h2 className="s-title">{t('home.evidenceTitle')}</h2>
                <p className="s-lead">{t('home.evidenceLead')}</p>
              </div>
            }
          />
          <Disclaimer text={settings.researchDisclaimer} />
        </div>
      </section>

      {/* Desarrollos */}
      <section className="sec dev-sec">
        <Orbit />
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <p className="eyebrow">{t('home.devEyebrow')}</p>
          <h2 className="s-title">{t('home.devTitle')}</h2>
          <p className="s-lead">{t('home.devLead')}</p>
          <div className="dev-grid">
            {developments.map((d) => (
              <Link className="dev" key={d.id} href={`/desarrollos/${d.slug}`}>
                <span className="ico">
                  <Icon name={formIcon[d.form] ?? 'drop'} />
                </span>
                <h3>{d.name}</h3>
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
        </div>
      </section>

      {/* Trayectoria */}
      {home.timeline && home.timeline.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <p className="eyebrow">{t('home.timelineEyebrow')}</p>
            <h2 className="s-title">{home.timelineTitle}</h2>
            <ol className="timeline">
              {home.timeline.map((m) => (
                <li className="tl" key={m.id}>
                  <b>{m.year}</b>
                  <span>{m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Equipo */}
      <section className="sec sec-soft" id="nosotros">
        <div className="wrap team">
          <div className="team-photos">
            {home.teamImages?.map((img, i) => (
              <div key={typeof img === 'object' ? img.id : i}>
                <MediaImage media={img} fill className="cover" sizes="(max-width: 900px) 100vw, 600px" />
              </div>
            ))}
          </div>
          <div>
            <p className="eyebrow">{t('home.teamEyebrow')}</p>
            <h2 className="s-title">{home.teamTitle}</h2>
            <p className="s-lead">
              <BrandText text={home.teamLead} />
            </p>
            <div className="people">
              {team.map((p) => (
                <div className="person card" key={p.id}>
                  <span className="avatar" aria-hidden="true">
                    {p.pending ? '—' : initials(p.name)}
                  </span>
                  <div>
                    <b>
                      {p.name}
                      {p.pending && <span className="tbd">{t('common.toBeConfirmed')}</span>}
                    </b>
                    <span>{p.position}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Publicaciones */}
      <section className="sec">
        <div className="wrap">
          <div className="evidence-head">
            <div>
              <p className="eyebrow">{t('home.pubsEyebrow')}</p>
              <h2 className="s-title">{t('home.pubsTitle')}</h2>
            </div>
            <Link className="btn btn-ghost" href="/publicaciones">
              {t('common.seeAll')} <Icon name="arrow" />
            </Link>
          </div>
          <div className="pubs">
            {publications.map((p) => (
              <article className="pub card" key={p.id}>
                <span className="y">{p.year}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p className="j">
                    {p.authors}
                    {p.journal && ` · ${p.journal}`}
                  </p>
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
      </section>

      {/* Llamado a la acción */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band">
            <Orbit />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h2>{home.ctaTitle}</h2>
              <p>
                <BrandText text={home.ctaText} />
              </p>
              <Link className="btn btn-cyan" href="/contacto" style={{ marginTop: 26 }}>
                {t('common.requestInfo')} <Icon name="arrow" />
              </Link>
            </div>
            <div className="cta-contacts">
              <a href={`mailto:${settings.email}`}>
                <Icon name="mail" />
                <span>
                  {settings.email}
                  {settings.responseTime && <small>{settings.responseTime}</small>}
                </span>
              </a>
              {settings.whatsapp ? (
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <Icon name="chat" />
                  <span>{t('contact.whatsapp')}</span>
                </a>
              ) : (
                <div>
                  <Icon name="chat" />
                  <span>
                    {t('contact.whatsapp')}
                    <small>{t('contact.numberPending')}</small>
                  </span>
                </div>
              )}
              <Link href="/contacto">
                <Icon name="pin" />
                <span>
                  {t('contact.location')}
                  <small>{settings.address || t('contact.addressPending')}</small>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
