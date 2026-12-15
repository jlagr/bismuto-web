'use server'

import { headers } from 'next/headers'

import { routing, type Locale } from '@/i18n/routing'

import { sendMail } from './email'
import { infoRequestSchema } from './infoRequestSchema'
import { getPayloadClient, getSiteSettings } from './payload'
import { rateLimit } from './rateLimit'

export type SubmitResult =
  | { ok: true; folio: string }
  | { ok: false; error: 'validation' | 'rate' | 'server'; fields?: string[] }

export async function submitInfoRequest(raw: unknown, meta: { locale: string; source: string }): Promise<SubmitResult> {
  const parsed = infoRequestSchema.safeParse(raw)
  if (!parsed.success) {
    return { ok: false, error: 'validation', fields: parsed.error.issues.map((i) => String(i.path[0])) }
  }
  const data = parsed.data
  // Honeypot lleno: respondemos como si todo hubiera ido bien, sin guardar nada.
  if (data.website) return { ok: true, folio: 'BIS-0000-0000' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local'
  if (!rateLimit(ip)) return { ok: false, error: 'rate' }

  const locale: Locale = (routing.locales as readonly string[]).includes(meta.locale)
    ? (meta.locale as Locale)
    : routing.defaultLocale

  try {
    const payload = await getPayloadClient()
    const developmentId = data.development ? Number(data.development) : undefined
    const doc = await payload.create({
      collection: 'info-requests',
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        organization: data.organization || undefined,
        interestType: data.interestType,
        development: Number.isFinite(developmentId) ? developmentId : undefined,
        message: data.message,
        privacyConsent: true,
        status: 'new',
        locale,
        source: meta.source.slice(0, 200),
      },
    })

    const settings = await getSiteSettings(locale)
    const team = settings.notificationEmail || settings.email
    const folio = doc.folio ?? ''
    // Los correos no deben impedir que la solicitud quede registrada.
    await Promise.allSettled([
      sendMail({
        to: team,
        replyTo: data.email,
        subject: `Nueva solicitud ${folio} · ${data.name}`,
        text: [
          `Folio: ${folio}`,
          `Nombre: ${data.name}`,
          `Correo: ${data.email}`,
          `Teléfono: ${data.phone || '—'}`,
          `Organización: ${data.organization || '—'}`,
          `Tipo: ${data.interestType}`,
          `Origen: ${meta.source}`,
          '',
          data.message,
        ].join('\n'),
      }),
      sendMail({
        to: data.email,
        subject:
          locale === 'en'
            ? `We received your request (${folio}) · Bismuto Nanomedicamentos`
            : `Recibimos tu solicitud (${folio}) · Bismuto Nanomedicamentos`,
        text:
          locale === 'en'
            ? `Hello ${data.name},\n\nThank you for contacting Bismuto Nanomedicamentos. Your reference is ${folio}. Our team will reply soon.\n\nYour message:\n${data.message}`
            : `Hola ${data.name}:\n\nGracias por escribir a Bismuto Nanomedicamentos. Tu folio es ${folio}. Nuestro equipo te responderá pronto.\n\nTu mensaje:\n${data.message}`,
      }),
    ]).then((results) =>
      results.forEach((r) => r.status === 'rejected' && console.error('[correo] Error al enviar', r.reason)),
    )

    return { ok: true, folio }
  } catch (err) {
    console.error('[solicitud] Error al guardar', err)
    return { ok: false, error: 'server' }
  }
}
