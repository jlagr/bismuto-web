import { z } from 'zod'

export const interestValues = [
  'physician',
  'institution',
  'distributor',
  'researcher',
  'investor',
  'public',
] as const

/** Validación compartida entre el formulario (cliente) y la acción de servidor. */
export const infoRequestSchema = z.object({
  interestType: z.enum(interestValues, { message: 'interest' }),
  name: z.string().trim().min(2, 'name').max(120, 'name'),
  email: z.string().trim().email('email').max(160, 'email'),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  organization: z.string().trim().max(160).optional().or(z.literal('')),
  development: z.string().optional().or(z.literal('')),
  message: z.string().trim().min(10, 'message').max(4000, 'message'),
  privacyConsent: z.literal(true, { message: 'consent' }),
  // Campo trampa (honeypot): las personas no lo ven; los bots suelen llenarlo.
  website: z.string().max(0).optional().or(z.literal('')),
})

export type InfoRequestInput = z.infer<typeof infoRequestSchema>
