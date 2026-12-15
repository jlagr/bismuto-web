import type { Publication } from '@/payload-types'

import { mediaPath } from './mediaPath'

/** Enlace principal de una publicación: DOI, luego PubMed, luego URL libre. */
export function publicationLinks(pub: Publication) {
  const links: { kind: 'doi' | 'pubmed' | 'url' | 'pdf'; href: string; label: string }[] = []
  if (pub.canHostPdf && pub.pdf && typeof pub.pdf === 'object' && pub.pdf.url) {
    links.push({ kind: 'pdf', href: mediaPath(pub.pdf.url), label: 'PDF' })
  }
  if (pub.doi) links.push({ kind: 'doi', href: `https://doi.org/${pub.doi}`, label: 'DOI' })
  if (pub.pubmedId)
    links.push({ kind: 'pubmed', href: `https://pubmed.ncbi.nlm.nih.gov/${pub.pubmedId}/`, label: 'PubMed' })
  if (pub.url) links.push({ kind: 'url', href: pub.url, label: 'Web' })
  return links
}
