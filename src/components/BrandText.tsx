import { Fragment } from 'react'

export const BRAND_NAME = 'Bismuto Nanomedicamentos'

export function Brand() {
  return <span className="brand">{BRAND_NAME}</span>
}

/** Resalta automáticamente el nombre de la empresa dentro de un texto del CMS. */
export function BrandText({ text }: { text?: string | null }) {
  if (!text) return null
  const parts = text.split(BRAND_NAME)
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <Brand />}
          {part}
        </Fragment>
      ))}
    </>
  )
}
