import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Excluye el panel, la API de Payload, archivos internos de Next y archivos estáticos.
  matcher: ['/((?!admin|api|_next|_vercel|brand|.*\\..*).*)'],
}
