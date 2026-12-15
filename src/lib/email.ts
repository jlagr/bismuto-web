import 'server-only'

import { Resend } from 'resend'

type Mail = { to: string; subject: string; text: string; replyTo?: string }

/**
 * Envía correo con Resend si hay RESEND_API_KEY. Sin clave (desarrollo local),
 * solo registra el envío en la consola para no bloquear el formulario.
 */
export async function sendMail({ to, subject, text, replyTo }: Mail): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.EMAIL_FROM || 'Bismuto Nanomedicamentos <no-reply@bismutonanomedicamentos.com>'
  if (!apiKey) {
    console.info(`[correo simulado] Para: ${to} · Asunto: ${subject}`)
    return
  }
  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({ from, to, subject, text, replyTo })
  if (error) throw new Error(`Resend: ${error.message}`)
}
