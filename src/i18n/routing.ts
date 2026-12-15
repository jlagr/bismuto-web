import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  // Español sin prefijo (/desarrollos); inglés con prefijo (/en/desarrollos).
  localePrefix: 'as-needed',
  // El español es el idioma principal: no se redirige según el idioma del navegador.
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]
