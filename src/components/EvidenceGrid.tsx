'use client'

import { useTranslations } from 'next-intl'
import { useState, type ReactNode } from 'react'

import { Icon } from './Icon'

export type EvidenceItem = {
  id: number
  title: string
  model: 'in-vitro' | 'murine' | 'other'
  year: number
  cellLine?: string | null
  value: string
  valueSuffix?: string | null
  description: string
  citation: string
  href?: string
}

const filters = ['all', 'in-vitro', 'murine'] as const

export function EvidenceGrid({ items, header }: { items: EvidenceItem[]; header: ReactNode }) {
  const t = useTranslations()
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const visible = items.filter((i) => filter === 'all' || i.model === filter)

  return (
    <>
      <div className="evidence-head">
        {header}
        <div className="filters" role="group" aria-label={t('home.filterLabel')}>
        {filters.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === 'all' ? t('home.filterAll') : t(`models.${f}`)}
          </button>
        ))}
        </div>
      </div>
      <div className="ev-grid" aria-live="polite">
        {visible.map((item) => (
          <article key={item.id} className="ev card">
            <div className="top">
              <span className="badge badge-model">{t(`models.${item.model}`)}</span>
              <span className="yr">{item.year}</span>
            </div>
            <h3>{item.title}</h3>
            {item.cellLine && <p className="cell">{item.cellLine}</p>}
            <div className={`val${item.value.length > 8 ? ' long' : ''}`}>
              {item.value}
              {item.valueSuffix && <small> {item.valueSuffix}</small>}
            </div>
            <p className="desc">{item.description}</p>
            {item.href ? (
              <a className="cite" href={item.href} target="_blank" rel="noopener noreferrer">
                <Icon name="doc" />
                {item.citation}
              </a>
            ) : (
              <span className="cite">
                <Icon name="doc" />
                {item.citation}
              </span>
            )}
          </article>
        ))}
      </div>
    </>
  )
}
