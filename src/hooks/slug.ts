import type { FieldHook } from 'payload'

export const toSlug = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Genera el slug a partir de otro campo si viene vacío. */
export const slugFrom =
  (field: string): FieldHook =>
  ({ value, data }) => {
    if (typeof value === 'string' && value.length > 0) return toSlug(value)
    const source = data?.[field]
    return typeof source === 'string' ? toSlug(source) : value
  }
