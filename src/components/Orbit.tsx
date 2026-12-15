import { useId } from 'react'

/** Motivo gráfico de órbitas y esferas tomado del logotipo. */
export function Orbit({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={`orbit ${className}`} viewBox="0 0 900 600" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`og${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0063A8" stopOpacity="0" />
          <stop offset=".45" stopColor="#0063A8" />
          <stop offset="1" stopColor="#2EB7E1" />
        </linearGradient>
        <radialGradient id={`sph${id}`} cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".45" stopColor="#C9D2DD" />
          <stop offset="1" stopColor="#6C7A8C" />
        </radialGradient>
      </defs>
      <ellipse cx="450" cy="300" rx="430" ry="170" fill="none" stroke={`url(#og${id})`} strokeWidth="2.5" transform="rotate(-18 450 300)" />
      <ellipse cx="450" cy="300" rx="360" ry="120" fill="none" stroke={`url(#og${id})`} strokeWidth="1.2" strokeOpacity=".6" transform="rotate(12 450 300)" />
      <ellipse cx="450" cy="300" rx="260" ry="250" fill="none" stroke="#2EB7E1" strokeOpacity=".12" strokeWidth="1" />
      <circle cx="842" cy="190" r="9" fill={`url(#sph${id})`} />
      <circle cx="120" cy="420" r="6" fill={`url(#sph${id})`} />
      <circle cx="700" cy="470" r="5" fill="#2EB7E1" />
      <circle cx="260" cy="128" r="4" fill="#2EB7E1" fillOpacity=".8" />
    </svg>
  )
}
