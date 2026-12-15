'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'

import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

import { Icon } from './Icon'

const items = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/#nosotros' },
  { key: 'nanomedicine', href: '/#nanomedicina' },
  { key: 'research', href: '/#investigacion' },
  { key: 'developments', href: '/desarrollos' },
  { key: 'publications', href: '/publicaciones' },
] as const

export function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)

  // Cierra el menú móvil al cambiar de página (incluye atrás/adelante del navegador).
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  const isActive = (href: string) => {
    if (href.includes('#')) return false
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="s-header" data-open={open}>
      <div className="wrap">
        <Link href="/" aria-label="Bismuto Nanomedicamentos — Inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="s-logo" src="/brand/logo-negativo.svg" alt="Bismuto Nanomedicamentos" width={253} height={100} />
        </Link>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={t('menu')}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <div className="menu" id="site-menu">
          <nav className="s-nav" aria-label={t('main')}>
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="lang" role="group" aria-label={t('language')}>
              {routing.locales.map((l) => (
                <Link key={l} href={pathname} locale={l} aria-current={l === locale ? 'true' : undefined} lang={l}>
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            <Link className="btn btn-primary btn-sm" href="/contacto">
              {t('contact')}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
