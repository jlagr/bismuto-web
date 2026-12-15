/**
 * Crea un usuario administrador sin pasar por la pantalla de /admin.
 * Uso: ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME="..." npm run create-admin
 */
import { getPayload } from 'payload'

import config from '../payload.config'

const email = process.env.ADMIN_EMAIL
const password = process.env.ADMIN_PASSWORD
if (!email || !password || password.length < 12) {
  console.error('Define ADMIN_EMAIL y ADMIN_PASSWORD (mínimo 12 caracteres).')
  process.exit(1)
}

const payload = await getPayload({ config })
const existing = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
if (existing.totalDocs > 0) {
  console.info(`El usuario ${email} ya existe; no se modificó.`)
} else {
  const user = await payload.create({
    collection: 'users',
    data: { email, password, name: process.env.ADMIN_NAME || email, role: 'admin' },
  })
  console.info(`Administrador creado: ${user.email}`)
}
process.exit(0)
