import type { Project } from '@/data/projects'
import { LOGO_H, LOGO_PATH, LOGO_W } from '@/components/brand/logo'

/** The HH logo inside an SVG scene, centred at (cx, cy). */
const Mark = ({ cx, cy, h, fill }: { cx: number; cy: number; h: number; fill: string }) => {
  const s = h / LOGO_H
  return <path d={LOGO_PATH} fill={fill} transform={`translate(${cx - (LOGO_W * s) / 2} ${cy - h / 2}) scale(${s})`} />
}

/**
 * Project media. Shows `project.video` or `project.cover` when provided; otherwise an
 * art-directed SVG placeholder for the project type, so the layout is complete before
 * real media exists. Replace by adding cover/video paths in src/data/projects.ts.
 */
export function ProjectMedia({ project, className = '', priority = false }: { project: Project; className?: string; priority?: boolean }) {
  if (project.video)
    return (
      <video
        className={`h-full w-full object-cover ${className}`}
        src={project.video}
        poster={project.cover}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${project.title} preview`}
      />
    )
  if (project.cover)
    return (
      <img
        className={`h-full w-full object-cover ${className}`}
        src={project.cover}
        alt={`${project.title} cover`}
        loading={priority ? 'eager' : 'lazy'}
      />
    )
  return <CoverArt kind={project.kind} title={project.title} className={className} />
}

export function CoverArt({ kind, title, className = '' }: { kind: Project['kind']; title: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role="img"
      aria-label={`${title} placeholder artwork`}
    >
      <defs>
        <radialGradient id={`orb-${kind}`} cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#c9ffe0" />
          <stop offset=".35" stopColor="#19C463" />
          <stop offset="1" stopColor="#08783F" />
        </radialGradient>
        <linearGradient id={`fade-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#19C463" stopOpacity=".35" />
          <stop offset="1" stopColor="#19C463" stopOpacity="0" />
        </linearGradient>
      </defs>
      {kind === 'astro' && <Astro />}
      {kind === 'vr' && <Vr />}
      {kind === 'game' && <Game />}
      {kind === 'nursery' && <Nursery />}
      {kind === 'mobile' && <Mobile />}
      {kind === 'dashboard' && <Dashboard />}
      {kind === 'finance' && <Finance />}
      {kind === 'portfolio' && <Portfolio />}
      {kind === '3d' && <ThreeD />}
      {kind === 'motion' && <Motion />}
      {kind === 'vfx' && <Vfx />}
      {kind === 'graphic' && <Graphic />}
    </svg>
  )
}

const Astro = () => (
  <g>
    <rect width="800" height="500" fill="#07110B" />
    {Array.from({ length: 70 }).map((_, i) => {
      const x = (i * 137.5) % 800
      const y = (i * 71.3) % 500
      return <rect key={i} x={x} y={y} width={i % 7 === 0 ? 3 : 1.6} height={i % 7 === 0 ? 3 : 1.6} fill="#EAF8EF" opacity={0.3 + (i % 5) * 0.12} />
    })}
    <ellipse cx="520" cy="250" rx="250" ry="70" fill="none" stroke="#19C463" strokeOpacity=".35" strokeWidth="2" transform="rotate(-12 520 250)" />
    <ellipse cx="520" cy="250" rx="170" ry="46" fill="none" stroke="#19C463" strokeOpacity=".25" strokeWidth="2" transform="rotate(-12 520 250)" />
    <Mark cx={520} cy={250} h={130} fill="url(#orb-astro)" />
    <circle cx="300" cy="300" r="22" fill="#0BAF57" />
    <circle cx="700" cy="190" r="12" fill="#EAF8EF" opacity=".8" />
    <path d="M110 120 L160 140 L190 110 L240 150 L280 130" stroke="#EAF8EF" strokeOpacity=".55" strokeWidth="1.5" fill="none" />
    {[[110, 120], [160, 140], [190, 110], [240, 150], [280, 130]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="3.5" fill="#EAF8EF" />
    ))}
  </g>
)

const Vr = () => (
  <g>
    <rect width="800" height="500" fill="#EAF8EF" />
    <rect x="60" y="300" width="680" height="150" rx="18" fill="#fff" />
    <rect x="100" y="330" width="220" height="90" rx="12" fill="#F7FAF8" />
    <rect x="130" y="350" width="160" height="12" rx="6" fill="#19C463" />
    <rect x="130" y="374" width="110" height="10" rx="5" fill="#07110B" opacity=".25" />
    <path d="M500 330 h40 v-20 h30 v20 h40 v30 h-40 v20 h-30 v-20 h-40z" fill="#19C463" opacity=".85" />
    <g transform="translate(400 170)">
      <rect x="-190" y="-80" width="380" height="160" rx="70" fill="#07110B" />
      <rect x="-170" y="-60" width="160" height="120" rx="50" fill="#0BAF57" />
      <rect x="10" y="-60" width="160" height="120" rx="50" fill="#0BAF57" />
      <rect x="-150" y="-44" width="70" height="30" rx="15" fill="#c9ffe0" opacity=".7" />
      <rect x="30" y="-44" width="70" height="30" rx="15" fill="#c9ffe0" opacity=".7" />
      <rect x="-230" y="-18" width="44" height="36" rx="10" fill="#07110B" />
      <rect x="186" y="-18" width="44" height="36" rx="10" fill="#07110B" />
    </g>
  </g>
)

const Game = () => (
  <g>
    <rect width="800" height="500" fill="#07110B" />
    <Mark cx={560} cy={150} h={130} fill="url(#orb-game)" />
    {Array.from({ length: 13 }).map((_, i) => (
      <line key={i} x1={400} y1={300} x2={-400 + i * 133} y2={520} stroke="#19C463" strokeOpacity=".25" />
    ))}
    {Array.from({ length: 6 }).map((_, i) => (
      <line key={`h${i}`} x1="0" x2="800" y1={318 + i * i * 6} y2={318 + i * i * 6} stroke="#19C463" strokeOpacity=".2" />
    ))}
    <path d="M0 330 L120 210 L190 260 L300 150 L420 290 L520 230 L640 320 L800 240 L800 330 Z" fill="#0f2a1b" />
    <path d="M300 150 L340 220 L260 230 Z M120 210 L150 250 L90 245 Z" fill="#1e4a32" />
    <path d="M0 360 L160 290 L280 340 L420 270 L560 350 L700 300 L800 340 L800 400 L0 400Z" fill="#0b1f14" />
    <rect x="370" y="250" width="22" height="34" rx="4" fill="#EAF8EF" />
    <circle cx="381" cy="243" r="9" fill="#EAF8EF" />
  </g>
)

const Nursery = () => (
  <g>
    <rect width="800" height="500" fill="#EAF8EF" />
    <rect x="120" y="70" width="560" height="360" rx="22" fill="#fff" stroke="#CFE9D9" />
    <rect x="120" y="70" width="150" height="360" rx="22" fill="#07110B" />
    <Mark cx={160} cy={112} h={28} fill="#19C463" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x="146" y={160 + i * 36} width={i === 0 ? 100 : 80} height="12" rx="6" fill="#EAF8EF" opacity={i === 0 ? 1 : 0.35} />
    ))}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${300 + i * 125} 110)`}>
        <rect width="110" height="120" rx="16" fill="#F7FAF8" />
        <path d="M55 92 C20 70 26 34 55 22 C84 34 90 70 55 92Z" fill={i === 1 ? '#19C463' : '#0BAF57'} opacity={0.85 - i * 0.15} />
        <path d="M55 92 V40" stroke="#08783F" strokeWidth="3" />
      </g>
    ))}
    {[0, 1, 2, 3].map((i) => (
      <g key={`r${i}`} transform={`translate(300 ${260 + i * 38})`}>
        <rect width="355" height="28" rx="8" fill={i % 2 ? '#fff' : '#F7FAF8'} />
        <rect x="14" y="10" width="110" height="8" rx="4" fill="#07110B" opacity=".55" />
        <rect x="260" y="7" width="70" height="14" rx="7" fill="#19C463" opacity={0.25 + i * 0.15} />
      </g>
    ))}
  </g>
)

const Mobile = () => (
  <g>
    <rect width="800" height="500" fill="#19C463" />
    <Mark cx={650} cy={110} h={300} fill="#0BAF57" />
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${250 + i * 190} ${60 + i * 40}) rotate(${i ? 6 : -6})`}>
        <rect width="170" height="350" rx="30" fill="#07110B" />
        <rect x="8" y="8" width="154" height="334" rx="24" fill="#fff" />
        <rect x="62" y="16" width="46" height="10" rx="5" fill="#07110B" />
        {i === 0 ? (
          <>
            <rect x="20" y="44" width="130" height="30" rx="15" fill="#F7FAF8" />
            <rect x="20" y="88" width="130" height="120" rx="16" fill="#EAF8EF" />
            <path d="M85 120 c-14 0 -22 10 -22 22 c0 16 22 34 22 34 s22 -18 22 -34 c0 -12 -8 -22 -22 -22z" fill="#19C463" />
            <circle cx="85" cy="142" r="7" fill="#fff" />
            {[0, 1, 2].map((k) => (
              <rect key={k} x="20" y={222 + k * 36} width="130" height="28" rx="10" fill="#F7FAF8" />
            ))}
          </>
        ) : (
          <>
            <circle cx="85" cy="80" r="30" fill="#EAF8EF" />
            <path d="M85 64 v32 M69 80 h32" stroke="#19C463" strokeWidth="8" strokeLinecap="round" />
            <rect x="34" y="128" width="102" height="10" rx="5" fill="#07110B" />
            <rect x="48" y="146" width="74" height="8" rx="4" fill="#07110B" opacity=".3" />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={20 + (k % 2) * 68} y={176 + Math.floor(k / 2) * 66} width="62" height="56" rx="12" fill={k === 1 ? '#19C463' : '#F7FAF8'} />
            ))}
            <rect x="20" y="306" width="130" height="24" rx="12" fill="#07110B" />
          </>
        )}
      </g>
    ))}
  </g>
)

const Dashboard = () => (
  <g>
    <rect width="800" height="500" fill="#F7FAF8" />
    <rect x="80" y="60" width="640" height="380" rx="24" fill="#fff" stroke="#E3EBE6" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${110 + i * 200} 90)`}>
        <rect width="180" height="80" rx="14" fill={i === 0 ? '#07110B' : '#F7FAF8'} />
        <rect x="16" y="18" width="60" height="8" rx="4" fill={i === 0 ? '#19C463' : '#07110B'} opacity=".6" />
        <rect x="16" y="40" width="100" height="18" rx="6" fill={i === 0 ? '#fff' : '#07110B'} />
      </g>
    ))}
    <rect x="110" y="196" width="380" height="214" rx="14" fill="#F7FAF8" />
    {[60, 110, 80, 150, 120, 170, 140, 190].map((h, i) => (
      <rect key={i} x={136 + i * 44} y={390 - h} width="26" height={h} rx="6" fill={i === 7 ? '#19C463' : '#07110B'} opacity={i === 7 ? 1 : 0.12 + i * 0.05} />
    ))}
    <rect x="510" y="196" width="180" height="214" rx="14" fill="#F7FAF8" />
    <circle cx="600" cy="290" r="54" fill="none" stroke="#E3EBE6" strokeWidth="18" />
    <circle cx="600" cy="290" r="54" fill="none" stroke="#19C463" strokeWidth="18" strokeDasharray="230 400" transform="rotate(-90 600 290)" strokeLinecap="round" />
    <rect x="540" y="370" width="120" height="10" rx="5" fill="#07110B" opacity=".4" />
  </g>
)

const Finance = () => (
  <g>
    <rect width="800" height="500" fill="#07110B" />
    <path d="M60 380 C160 360 200 260 300 280 S440 180 520 200 S660 110 740 90 V440 H60Z" fill="url(#fade-finance)" />
    <path d="M60 380 C160 360 200 260 300 280 S440 180 520 200 S660 110 740 90" fill="none" stroke="#19C463" strokeWidth="4" />
    <circle cx="740" cy="90" r="9" fill="#19C463" />
    <circle cx="740" cy="90" r="20" fill="#19C463" opacity=".2" />
    <text x="60" y="110" fill="#EAF8EF" fontFamily="Archivo, Arial" fontWeight="800" fontSize="56">MoneyMinder</text>
    <text x="62" y="146" fill="#19C463" fontFamily="Hanken Grotesk, Arial" fontWeight="600" fontSize="20">2.0</text>
    {[0, 1, 2].map((i) => (
      <rect key={i} x={60 + i * 150} y="410" width="130" height="40" rx="20" fill={i === 0 ? '#19C463' : '#1D2A22'} />
    ))}
  </g>
)

const Portfolio = () => (
  <g>
    <rect width="800" height="500" fill="#fff" />
    <rect x="100" y="60" width="600" height="380" rx="20" fill="#F7FAF8" stroke="#E3EBE6" />
    <circle cx="128" cy="86" r="6" fill="#E3EBE6" />
    <circle cx="148" cy="86" r="6" fill="#E3EBE6" />
    <circle cx="168" cy="86" r="6" fill="#19C463" />
    <rect x="140" y="140" width="300" height="34" rx="8" fill="#07110B" />
    <rect x="140" y="186" width="220" height="34" rx="8" fill="#07110B" />
    <rect x="140" y="240" width="260" height="10" rx="5" fill="#07110B" opacity=".3" />
    <rect x="140" y="260" width="200" height="10" rx="5" fill="#07110B" opacity=".3" />
    <rect x="140" y="300" width="120" height="40" rx="20" fill="#19C463" />
    <rect x="480" y="130" width="180" height="250" rx="90" fill="#EAF8EF" />
    <Mark cx={570} cy={255} h={120} fill="url(#orb-portfolio)" />
  </g>
)

const ThreeD = () => (
  <g>
    <rect width="800" height="500" fill="#EAF8EF" />
    <ellipse cx="400" cy="420" rx="300" ry="40" fill="#07110B" opacity=".08" />
    <Mark cx={300} cy={260} h={230} fill="url(#orb-3d)" />
    <ellipse cx="300" cy="260" rx="190" ry="44" fill="none" stroke="#07110B" strokeWidth="10" transform="rotate(-14 300 260)" />
    <g transform="translate(520 210)">
      <path d="M0 -70 L80 -30 L80 60 L0 100 L-80 60 L-80 -30Z" fill="#fff" />
      <path d="M0 -70 L80 -30 L0 10 L-80 -30Z" fill="#F7FAF8" />
      <path d="M0 10 L80 -30 L80 60 L0 100Z" fill="#CFE9D9" />
    </g>
  </g>
)

const Motion = () => (
  <g>
    <rect width="800" height="500" fill="#fff" />
    <path d="M80 330 C220 330 240 110 400 110 S580 330 720 330" fill="none" stroke="#07110B" strokeWidth="4" />
    {[
      [80, 330],
      [400, 110],
      [720, 330],
    ].map(([x, y], i) => (
      <g key={i}>
        <path d={`M${x} ${y - 14} L${x + 14} ${y} L${x} ${y + 14} L${x - 14} ${y}Z`} fill={i === 1 ? '#19C463' : '#07110B'} />
      </g>
    ))}
    <line x1="400" y1="110" x2="300" y2="110" stroke="#19C463" strokeWidth="2" />
    <line x1="400" y1="110" x2="500" y2="110" stroke="#19C463" strokeWidth="2" />
    <circle cx="300" cy="110" r="6" fill="#19C463" />
    <circle cx="500" cy="110" r="6" fill="#19C463" />
    {[0, 1, 2].map((i) => (
      <g key={`t${i}`} transform={`translate(80 ${380 + i * 30})`}>
        <rect width="640" height="18" rx="9" fill="#F7FAF8" />
        <rect x={60 + i * 90} width={220 - i * 40} height="18" rx="9" fill={i === 0 ? '#19C463' : '#07110B'} opacity={i === 0 ? 1 : 0.2} />
      </g>
    ))}
  </g>
)

const Vfx = () => (
  <g>
    <rect width="800" height="500" fill="#07110B" />
    {Array.from({ length: 14 }).map((_, i) => (
      <line key={i} x1={-100 + i * 80} y1="500" x2={200 + i * 80} y2="0" stroke="#19C463" strokeOpacity={0.05 + (i % 3) * 0.05} strokeWidth={i % 4 === 0 ? 3 : 1} />
    ))}
    <text x="400" y="300" textAnchor="middle" fontFamily="Archivo, Arial" fontWeight="900" fontSize="190" fill="#ff3b6b" opacity=".55" transform="translate(-6 0)">VFX</text>
    <text x="400" y="300" textAnchor="middle" fontFamily="Archivo, Arial" fontWeight="900" fontSize="190" fill="#19C463" opacity=".7" transform="translate(6 0)">VFX</text>
    <text x="400" y="300" textAnchor="middle" fontFamily="Archivo, Arial" fontWeight="900" fontSize="190" fill="#EAF8EF">VFX</text>
  </g>
)

const Graphic = () => (
  <g>
    <rect width="800" height="500" fill="#F7FAF8" />
    <rect x="90" y="70" width="260" height="360" rx="10" fill="#07110B" />
    <Mark cx={220} cy={205} h={170} fill="url(#orb-graphic)" />
    <rect x="120" y="330" width="160" height="16" rx="4" fill="#EAF8EF" />
    <rect x="120" y="356" width="110" height="10" rx="4" fill="#EAF8EF" opacity=".5" />
    <rect x="400" y="110" width="300" height="300" rx="150" fill="#19C463" />
    <rect x="460" y="170" width="180" height="180" fill="#fff" transform="rotate(12 550 260)" />
    <circle cx="550" cy="260" r="40" fill="#07110B" />
  </g>
)
