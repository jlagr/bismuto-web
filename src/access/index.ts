import type { Access, FieldAccess } from 'payload'

type Role = 'admin' | 'editor'

const hasRole = (user: unknown, roles: Role[]): boolean =>
  Boolean(user && typeof user === 'object' && 'role' in user && roles.includes((user as { role: Role }).role))

/** Solo administradores. */
export const isAdmin: Access = ({ req: { user } }) => hasRole(user, ['admin'])
export const isAdminField: FieldAccess = ({ req: { user } }) => hasRole(user, ['admin'])

/** Administradores y editores (equipo con acceso al panel). */
export const isStaff: Access = ({ req: { user } }) => hasRole(user, ['admin', 'editor'])

/** Público solo ve lo publicado; el equipo ve también borradores. */
export const publishedOrStaff: Access = ({ req: { user } }) => {
  if (hasRole(user, ['admin', 'editor'])) return true
  return { _status: { equals: 'published' } }
}

/** El administrador ve todo; cada usuario se ve a sí mismo. */
export const adminOrSelf: Access = ({ req: { user } }) => {
  if (hasRole(user, ['admin'])) return true
  if (!user) return false
  return { id: { equals: user.id } }
}

export const anyone: Access = () => true
