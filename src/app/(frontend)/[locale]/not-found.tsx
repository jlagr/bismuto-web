import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('notFound')
  return (
    <div className="wrap">
      <div className="prose-page">
        <h1>{t('title')}</h1>
        <p>{t('text')}</p>
        <Link className="btn btn-primary" href="/" style={{ marginTop: 24 }}>
          {t('back')}
        </Link>
      </div>
    </div>
  )
}
