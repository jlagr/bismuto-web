import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { infoRequestSchema } from '@/lib/infoRequestSchema'

let payload: Payload
const created: number[] = []

describe('Solicitudes de información', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    for (const id of created) await payload.delete({ collection: 'info-requests', id })
  })

  it('asigna un folio BIS-AAAA-NNNN consecutivo', async () => {
    const base = {
      name: 'Prueba',
      email: 'prueba@bismuto.test',
      interestType: 'physician' as const,
      message: 'Mensaje de prueba',
      privacyConsent: true,
      status: 'new' as const,
    }
    const a = await payload.create({ collection: 'info-requests', data: base })
    const b = await payload.create({ collection: 'info-requests', data: base })
    created.push(a.id, b.id)
    const year = new Date().getFullYear()
    expect(a.folio).toMatch(new RegExp(`^BIS-${year}-\\d{4}$`))
    expect(Number(b.folio!.slice(-4))).toBe(Number(a.folio!.slice(-4)) + 1)
    expect(a.status).toBe('new')
  })

  it('el esquema exige consentimiento y un correo válido', () => {
    const r = infoRequestSchema.safeParse({
      interestType: 'investor',
      name: 'Ana',
      email: 'no-es-correo',
      message: 'Hola, quiero información',
      privacyConsent: false,
    })
    expect(r.success).toBe(false)
    const fields = r.success ? [] : r.error.issues.map((i) => i.path[0])
    expect(fields).toContain('email')
    expect(fields).toContain('privacyConsent')
  })

  it('el público no puede leer solicitudes por la API', async () => {
    await expect(payload.find({ collection: 'info-requests', overrideAccess: false })).rejects.toThrow()
  })
})
