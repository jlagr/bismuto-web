'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { Link, usePathname } from '@/i18n/navigation'
import { submitInfoRequest, type SubmitResult } from '@/lib/actions'
import { infoRequestSchema, interestValues, type InfoRequestInput } from '@/lib/infoRequestSchema'

import { Icon } from './Icon'

type Option = { id: number; label: string }

export function ContactForm({ developments, defaultDevelopment }: { developments: Option[]; defaultDevelopment?: number }) {
  const t = useTranslations()
  const locale = useLocale()
  const pathname = usePathname()
  const [result, setResult] = useState<SubmitResult | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InfoRequestInput>({
    resolver: zodResolver(infoRequestSchema),
    defaultValues: {
      interestType: 'physician',
      development: defaultDevelopment ? String(defaultDevelopment) : '',
      website: '',
    },
  })

  const onSubmit = async (values: InfoRequestInput) => {
    setResult(null)
    const res = await submitInfoRequest(values, { locale, source: pathname })
    setResult(res)
    if (res.ok) reset()
  }

  const err = (field: keyof InfoRequestInput) =>
    errors[field] ? (
      <p className="field-error" id={`${field}-error`} role="alert">
        {t(`form.errors.${errors[field]?.message as 'name'}`)}
      </p>
    ) : null

  const aria = (field: keyof InfoRequestInput) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  })

  return (
    <form className="form card" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>{t('form.title')}</h2>
      <p className="sub">{t('form.required')}</p>

      <fieldset className="field" style={{ marginTop: 20, border: 0, padding: 0 }}>
        <legend>{t('form.iam')}</legend>
        <div className="who">
          {interestValues.map((v) => (
            <span key={v}>
              <input type="radio" id={`who-${v}`} value={v} {...register('interestType')} />
              <label htmlFor={`who-${v}`}>{t(`interest.${v}`)}</label>
            </span>
          ))}
        </div>
        {err('interestType')}
      </fieldset>

      <div className="f-row">
        <div className="field">
          <label htmlFor="name">{t('form.name')}</label>
          <input id="name" autoComplete="name" placeholder={t('form.namePh')} {...register('name')} {...aria('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="email">{t('form.email')}</label>
          <input id="email" type="email" autoComplete="email" placeholder={t('form.emailPh')} {...register('email')} {...aria('email')} />
          {err('email')}
        </div>
      </div>
      <div className="f-row">
        <div className="field">
          <label htmlFor="phone">
            {t('form.phone')} <i>{t('form.optional')}</i>
          </label>
          <input id="phone" type="tel" autoComplete="tel" {...register('phone')} />
        </div>
        <div className="field">
          <label htmlFor="organization">
            {t('form.organization')} <i>{t('form.optional')}</i>
          </label>
          <input id="organization" autoComplete="organization" placeholder={t('form.orgPh')} {...register('organization')} />
        </div>
      </div>
      <div className="field" style={{ marginTop: 16 }}>
        <label htmlFor="development">{t('form.development')}</label>
        <select id="development" {...register('development')}>
          {developments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.label}
            </option>
          ))}
          <option value="">{t('form.general')}</option>
        </select>
      </div>
      <div className="field" style={{ marginTop: 16 }}>
        <label htmlFor="message">{t('form.message')}</label>
        <textarea id="message" placeholder={t('form.messagePh')} {...register('message')} {...aria('message')} />
        {err('message')}
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <label className="consent">
        <input type="checkbox" {...register('privacyConsent')} {...aria('privacyConsent')} />
        <span>
          {t('form.consentBefore')} <Link href="/legal/aviso-de-privacidad">{t('form.consentLink')}</Link>{' '}
          {t('form.consentAfter')}
        </span>
      </label>
      {err('privacyConsent')}

      <div className="submit">
        <small>
          <Icon name="lock" />
          {t('form.protected')}
        </small>
        <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? t('form.sending') : t('form.submit')} <Icon name="arrow" />
        </button>
      </div>

      <div role="status" aria-live="polite">
        {result?.ok && (
          <p className="toast toast-ok">{t.rich('form.success', { folio: result.folio, b: (c) => <b>{c}</b> })}</p>
        )}
        {result && !result.ok && (
          <p className="toast toast-error">{t(result.error === 'rate' ? 'form.rateLimited' : 'form.error')}</p>
        )}
      </div>
    </form>
  )
}
