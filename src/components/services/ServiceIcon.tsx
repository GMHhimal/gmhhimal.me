import type { ServiceIconKind } from '@/data/services'

/** Line icons; parts with .ic-move animate on card hover (see Services.tsx). */
export function ServiceIcon({ kind }: { kind: ServiceIconKind }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true" className="overflow-visible">
      {kind === 'uiux' && (
        <g {...common}>
          <rect x="6" y="10" width="44" height="32" rx="6" />
          <path d="M6 18h44" />
          <rect x="12" y="24" width="14" height="12" rx="3" className="ic-move" />
          <path d="M33 26h11M33 32h7" />
          <path d="M38 40l4 10 2-4 4-2z" fill="#19C463" stroke="#19C463" className="ic-move" />
        </g>
      )}
      {kind === 'fullstack' && (
        <g {...common}>
          <path d="M28 8l20 10-20 10L8 18z" className="ic-move" />
          <path d="M8 28l20 10 20-10" />
          <path d="M8 38l20 10 20-10" stroke="#19C463" />
        </g>
      )}
      {kind === 'web' && (
        <g {...common}>
          <circle cx="28" cy="28" r="20" />
          <ellipse cx="28" cy="28" rx="8" ry="20" className="ic-move" />
          <path d="M8 28h40M12 18h32M12 38h32" />
          <circle cx="44" cy="12" r="4" fill="#19C463" stroke="none" className="ic-move" />
        </g>
      )}
      {kind === '3d' && (
        <g {...common}>
          <path d="M28 6l20 11v22L28 50 8 39V17z" />
          <path d="M8 17l20 11 20-11M28 28v22" />
          <circle cx="28" cy="28" r="4" fill="#19C463" stroke="none" className="ic-move" />
        </g>
      )}
      {kind === 'motion' && (
        <g {...common}>
          <path d="M6 44C18 44 18 12 30 12s12 32 20 32" />
          <path d="M30 6l4 6-4 6-4-6z" fill="#19C463" stroke="#19C463" className="ic-move" />
          <path d="M6 50h44" strokeDasharray="2 5" />
        </g>
      )}
      {kind === 'video' && (
        <g {...common}>
          <rect x="6" y="12" width="44" height="32" rx="6" />
          <path d="M24 21l11 7-11 7z" fill="#19C463" stroke="#19C463" className="ic-move" />
          <path d="M6 50h14M26 50h24" />
        </g>
      )}
      {kind === 'graphic' && (
        <g {...common}>
          <circle cx="22" cy="22" r="14" />
          <rect x="24" y="24" width="24" height="24" rx="4" fill="#19C463" fillOpacity=".25" stroke="#19C463" className="ic-move" />
        </g>
      )}
      {kind === 'game' && (
        <g {...common}>
          <path d="M16 18h24a10 10 0 0110 10v4a8 8 0 01-14 5l-3-3H23l-3 3a8 8 0 01-14-5v-4a10 10 0 0110-10z" />
          <path d="M16 24v8M12 28h8" />
          <circle cx="38" cy="25" r="2.5" fill="#19C463" stroke="none" className="ic-move" />
          <circle cx="43" cy="30" r="2.5" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  )
}
