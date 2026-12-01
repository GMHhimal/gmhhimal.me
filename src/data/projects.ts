/**
 * Projects.
 *
 * MEDIA SLOTS — for each project you can add (all optional):
 *   cover:  '/projects/<slug>/cover.webp'   (put the file in public/projects/<slug>/cover.webp)
 *   video:  '/projects/<slug>/preview.mp4'  (short, muted, ~5–10 s loop, H.264, < 4 MB)
 * Until a cover is set, a generated art-directed placeholder is shown (see CoverArt.tsx).
 *
 * Case-study copy marked `draft: true` was written from the CV only — replace it with the real story.
 */
export type ProjectCategory =
  | 'UI/UX'
  | 'Web Development'
  | 'Full Stack Development'
  | '3D / Animation'
  | 'Motion Graphics'
  | 'Graphic Design'
  | 'Game Development'

export type CoverKind = 'astro' | 'vr' | 'game' | 'nursery' | 'mobile' | 'dashboard' | 'finance' | 'portfolio' | '3d' | 'motion' | 'vfx' | 'graphic'

export interface CaseSection {
  heading: string
  body: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  categories: ProjectCategory[]
  kind: CoverKind
  role: string
  tools: string[]
  year?: string
  cover?: string
  video?: string
  links: { label: string; href: string }[]
  /** small badge shown on cards, e.g. 'Latest' or 'In development' */
  status?: string
  draft?: boolean
  sections: CaseSection[]
}

export const projects: Project[] = [
  {
    slug: 'astronomy-game',
    title: 'Astronaut Game',
    tagline: 'Astronaut-themed game project, developed with Unity and C#.',
    categories: ['Game Development', '3D / Animation'],
    kind: 'astro',
    role: 'Game developer, 3D artist, UI designer',
    tools: ['Unity', 'Blender', 'C#'],
    year: '2026',
    status: 'Latest',
    links: [{ label: 'GitHub repository', href: 'https://github.com/GMHhimal/Astronault-Project-MPM' }],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'An astronaut-themed game project. View the development files and project history in the linked GitHub repository.' },
      { heading: 'My role', body: 'Game design, 3D modelling of planets and environments, gameplay programming and the in-game interface.' },
      { heading: 'Gameplay', body: 'Gameplay and visuals are part of the astronaut game project; see the GitHub repository for source and updates.' },
      { heading: 'Final outcome', body: 'Add gameplay footage, screenshots and a playable link here.' },
    ],
  },
  {
    slug: 'nursing-vr',
    title: 'Nursing VR Game',
    tagline: 'A virtual-reality game for practising nursing care procedures in a safe, repeatable way.',
    categories: ['Game Development', '3D / Animation'],
    kind: 'vr',
    role: 'VR developer, 3D artist, interaction designer',
    tools: ['Unity', 'Blender', 'VR'],
    year: '2026',
    status: 'In development',
    links: [{ label: 'GitHub repository', href: 'https://github.com/Seniduni/Research-Project-J26-IM-304' }],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'A VR training game where nursing students practise clinical procedures step by step in a realistic virtual ward.' },
      { heading: 'Problem', body: 'Hands-on practice time with real equipment is limited. VR lets students repeat procedures as often as they need without risk.' },
      { heading: 'My role', body: 'VR interaction design, 3D modelling of the ward and equipment, and development of the training scenarios.' },
      { heading: 'Status', body: 'Research and development project; the team repository contains the current source and progress.' },
    ],
  },
  {
    slug: 'lost-world-studio',
    title: 'Lost World Studio',
    tagline: '2D and 3D games built in Unity and Unreal Engine 5.',
    categories: ['Game Development', '3D / Animation'],
    kind: 'game',
    role: 'Game developer, 3D artist',
    tools: ['Unity', 'Unreal Engine 5', 'Blender', 'C#'],
    links: [{ label: 'GitHub', href: 'https://github.com/GMHhimal' }],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'Lost World Studio is where I build my games: small 2D and 3D worlds, made end to end from the first greybox to a playable build.' },
      { heading: 'My role', body: 'Game design, 3D modelling in Blender, level building, gameplay scripting in C# (Unity) and Blueprints (Unreal Engine 5), UI and trailers.' },
      { heading: 'Process', body: 'Paper prototype, greybox level, core loop, art pass, then polish: lighting, sound and juice.' },
      { heading: '3D', body: 'Characters and props are modelled and animated in Blender, then optimised for real-time engines.' },
      { heading: 'Final outcome', body: 'Add gameplay footage, a playable link and a short post-mortem here.' },
    ],
  },
  {
    slug: 'deshini-plant-nursery',
    title: 'Deshini Plant Nursery',
    tagline: 'A nursery management system, designed and built end to end.',
    categories: ['UI/UX', 'Full Stack Development'],
    kind: 'nursery',
    role: 'UI/UX designer, full-stack developer',
    tools: ['Figma', 'React', 'Node.js', 'MongoDB'],
    links: [{ label: 'GitHub', href: 'https://github.com/AmandaBND/Deshini-plant-nursery' }],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'A management system for a plant nursery covering stock, orders and customers, designed in Figma and built as a web application.' },
      { heading: 'Problem', body: 'Stock and orders were tracked by hand, so staff could not see what was available or what needed reordering.' },
      { heading: 'My role', body: 'User research, flows, wireframes and the final UI, plus development of the web application.' },
      { heading: 'Research', body: 'Walked through daily tasks with nursery staff to map which screens they need most often.' },
      { heading: 'Wireframes', body: 'Low-fidelity flows for inventory, orders and customer records before moving to visual design.' },
      { heading: 'Development', body: 'Built with a JavaScript stack and a document database; source on GitHub.' },
      { heading: 'Final outcome', body: 'Add screenshots, a demo video and results here.' },
    ],
  },
  {
    slug: 'ui-collection',
    title: 'Interface Collection',
    tagline: 'Internship UI, a health-care finder app, a dashboard and more.',
    categories: ['UI/UX'],
    kind: 'mobile',
    role: 'UI/UX designer',
    tools: ['Figma', 'Adobe XD'],
    links: [
      { label: 'Internship UI', href: 'https://www.figma.com/design/Mr82w4tkf3yCqT6nc16OSg/UI-UX?node-id=1-3' },
      { label: 'UI/UX portfolio', href: 'https://drive.google.com/file/d/16xbgmNbgte13Z4ccmPjnPg_6vOvzSbLY/view' },
    ],
    sections: [
      { heading: 'Overview', body: 'A set of interface projects: internship product UI, a medical health-care finder mobile app and an analytics dashboard.' },
      { heading: 'Process', body: 'Each starts from user flows and wireframes in Figma, then moves to a component-based visual system and clickable prototype.' },
    ],
  },
  {
    slug: 'health-care-finder',
    title: 'Health Care Finder',
    tagline: 'Mobile app to find nearby medical care.',
    categories: ['UI/UX'],
    kind: 'mobile',
    role: 'UI/UX designer',
    tools: ['Figma'],
    links: [{ label: 'Figma', href: 'https://www.figma.com/design/bP9tJ3rcGCvZuLkVFrCWMp/Medical-health-Care-Finder?node-id=0-1' }],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'A mobile app that helps people find nearby doctors, pharmacies and hospitals and book a visit.' },
      { heading: 'UI', body: 'Large tap targets, clear status colours and a search-first home screen.' },
    ],
  },
  {
    slug: 'dashboard-ui',
    title: 'Dashboard UI',
    tagline: 'Analytics dashboard with a modular card system.',
    categories: ['UI/UX'],
    kind: 'dashboard',
    role: 'UI designer',
    tools: ['Figma'],
    links: [{ label: 'Figma', href: 'https://www.figma.com/design/y3Dz8eZvT4ANsvAldKnbym/Untitled?node-id=0-1' }],
    draft: true,
    sections: [{ heading: 'Overview', body: 'A dashboard concept where each card is a reusable component with consistent spacing and data states.' }],
  },
  {
    slug: 'moneyminder',
    title: 'MoneyMinder 2.0',
    tagline: 'Personal finance tracking, redesigned.',
    categories: ['UI/UX', 'Web Development'],
    kind: 'finance',
    role: 'UI/UX designer, developer',
    tools: ['Figma', 'React'],
    links: [{ label: 'GitHub', href: 'https://github.com/GMHhimal' }],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'The second version of a personal finance tracker, focused on quick expense entry and readable monthly summaries.' },
      { heading: 'Final outcome', body: 'Add the live link, screenshots and what changed from version 1.' },
    ],
  },
  {
    slug: 'internship-ui',
    title: 'Internship Product UI',
    tagline: 'Product interface designed during internship.',
    categories: ['UI/UX'],
    kind: 'portfolio',
    role: 'UI/UX designer',
    tools: ['Figma'],
    links: [{ label: 'Figma', href: 'https://www.figma.com/design/Mr82w4tkf3yCqT6nc16OSg/UI-UX?node-id=1-3' }],
    draft: true,
    sections: [{ heading: 'Overview', body: 'Screens and components designed for an internship product team.' }],
  },
  {
    slug: '3d-works',
    title: '3D Modelling & Animation',
    tagline: 'Products, environments and characters from Blender.',
    categories: ['3D / Animation'],
    kind: '3d',
    role: '3D artist',
    tools: ['Blender'],
    links: [{ label: 'ArtStation', href: 'https://gmhhimal4.artstation.com/' }],
    sections: [
      { heading: 'Overview', body: 'A selection of 3D modelling and animation work for clients and personal projects, published on ArtStation.' },
      { heading: '3D', body: 'Modelled, textured, lit and rendered in Blender.' },
    ],
  },
  {
    slug: '3d-2d-designs',
    title: '3D & 2D Designs',
    tagline: 'Posters, social graphics and 3D compositions.',
    categories: ['Graphic Design', '3D / Animation'],
    kind: 'graphic',
    role: 'Designer',
    tools: ['Photoshop', 'Illustrator', 'Blender'],
    links: [{ label: 'ArtStation', href: 'https://gmhhimal4.artstation.com/' }],
    sections: [{ heading: 'Overview', body: 'Graphic and 3D design work across print, social and digital campaigns.' }],
  },
  {
    slug: 'annual-report-motion',
    title: 'Annual Report Motion',
    tagline: 'Motion graphics and layout for banking annual reports.',
    categories: ['Motion Graphics', 'Graphic Design'],
    kind: 'motion',
    role: 'Motion & visual designer at Smart Media',
    tools: ['After Effects', 'InDesign', 'Illustrator'],
    year: '2025',
    links: [],
    draft: true,
    sections: [
      { heading: 'Overview', body: 'Visuals, motion graphics and video content produced for banking annual reports at Smart Media.' },
      { heading: 'Motion', body: 'Animated financial highlights so key figures read in seconds on screen and on social.' },
    ],
  },
  {
    slug: 'supreme-tv-vfx',
    title: 'Supreme TV — VFX & GFX',
    tagline: '3D, compositing and broadcast graphics.',
    categories: ['Motion Graphics', '3D / Animation'],
    kind: 'vfx',
    role: '3D designer, VFX, GFX, video editor',
    tools: ['Blender', 'After Effects', 'Premiere Pro', 'DaVinci Resolve'],
    year: '2025',
    links: [],
    draft: true,
    sections: [{ heading: 'Overview', body: '3D elements, visual effects and graphics packages produced for Supreme TV programmes.' }],
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)

/** Which projects appear in which showcase layout on the homepage. */
export const showcase = {
  /** large featured project at the top of Selected Work */
  cinematic: 'astronomy-game',
  /** second large project, shown beside its story */
  sticky: 'nursing-vr',
  /** draggable row of interface work */
  gallery: ['deshini-plant-nursery', 'internship-ui', 'health-care-finder', 'dashboard-ui', 'moneyminder'],
  /** grid of games, 3D and motion work */
  floating: ['lost-world-studio', '3d-works', '3d-2d-designs', 'annual-report-motion', 'supreme-tv-vfx'],
}
