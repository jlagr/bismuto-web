/**
 * Uso: npm run seed  (desarrollo)
 * Borra y recarga el contenido inicial. Se niega a correr en producción salvo con SEED_FORCE=true.
 */
import { getPayload } from 'payload'

import config from '../payload.config'
import { seed } from './seed'

if (process.env.NODE_ENV === 'production' && process.env.SEED_FORCE !== 'true') {
  console.error('El seed no corre en producción sin SEED_FORCE=true.')
  process.exit(1)
}

// `payload run` termina el proceso al volver del import: hay que esperar aquí.
try {
  const payload = await getPayload({ config })
  await seed(payload)
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
