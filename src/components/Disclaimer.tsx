import { Icon } from './Icon'
import { BrandText } from './BrandText'

/** Aviso sanitario. Su texto se administra en Configuración del sitio. */
export function Disclaimer({ text, lead }: { text?: string | null; lead?: string }) {
  if (!text) return null
  return (
    <div className="disclaimer" role="note">
      <Icon name="info" />
      <span>
        {lead && <b>{lead} </b>}
        <BrandText text={text} />
      </span>
    </div>
  )
}
