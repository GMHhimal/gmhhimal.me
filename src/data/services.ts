export type ServiceIconKind =
  | 'uiux'
  | 'fullstack'
  | 'web'
  | '3d'
  | 'motion'
  | 'video'
  | 'graphic'
  | 'game'

export interface Service {
  id: string
  title: string
  description: string
  icon: ServiceIconKind
  tools: string[]
  /** project slugs from projects.ts */
  projects: string[]
  /** Direct Fiverr gig URL */
  gigUrl?: string
  /** A static, indexable page with service details. */
  pagePath?: string
}

export const services: Service[] = [
  {
    id: 'uiux',
    title: 'UI / UX Design',
    description: 'Research, user flows, wireframes and high-fidelity interfaces for web, mobile and dashboards, prototyped in Figma.',
    icon: 'uiux',
    tools: ['Figma', 'Adobe XD'],
    projects: ['ui-collection', 'deshini-plant-nursery'],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'MERN, Spring Boot and PHP/Laravel applications, from database schema to the last button state.',
    icon: 'fullstack',
    tools: ['React', 'Node.js', 'MongoDB', 'Spring Boot', 'Laravel'],
    projects: ['deshini-plant-nursery', 'moneyminder'],
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Responsive marketing sites and WordPress builds with clean code, fast load times and room for motion.',
    icon: 'web',
    tools: ['TypeScript', 'WordPress', 'Tailwind'],
    projects: ['moneyminder'],
  },
  {
    id: '3d',
    title: '3D Character Modeling & Animation',
    description: 'Character modeling, sculpting, texturing and rigging in Blender for games, animation and 3D production.',
    icon: '3d',
    tools: ['Blender'],
    projects: ['3d-works', '3d-2d-designs'],
    gigUrl: 'https://www.fiverr.com/haritha2021/do-3d-character-modeling-sculpting-texturing-rigging',
    pagePath: '/services/3d-character-modeling/',
  },
  {
    id: 'motion',
    title: 'Motion Graphics',
    description: 'Explainers, annual-report films and UI motion that give numbers and stories a sense of pace.',
    icon: 'motion',
    tools: ['After Effects'],
    projects: ['annual-report-motion'],
  },
  {
    id: 'video',
    title: 'Video Editing & VFX',
    description: 'Editing, social reels and compositing for Instagram, YouTube Shorts, TikTok and Facebook, from rough cut to final grade.',
    icon: 'video',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    projects: ['supreme-tv-vfx'],
    gigUrl: 'https://www.fiverr.com/haritha2021/edit-your-instagram-youtube-shorts-tiktoks-and-facebook-reels',
    pagePath: '/services/video-editing/',
  },
  {
    id: 'graphic',
    title: 'Graphic Design',
    description: 'Identity, print and social design, including report layouts that stay readable at 200 pages.',
    icon: 'graphic',
    tools: ['Photoshop', 'Illustrator', 'InDesign'],
    projects: ['3d-2d-designs', 'annual-report-motion'],
  },
  {
    id: 'game',
    title: 'Unity Game Development',
    description: '2D and 3D games and Unity prototypes, from first concept and mechanics to a playable build.',
    icon: 'game',
    tools: ['Unity', 'Unreal Engine 5', 'C#', 'Blueprints'],
    projects: ['lost-world-studio'],
    gigUrl: 'https://www.fiverr.com/haritha2021/do-game-development-and-build-prototype-using-unity',
    pagePath: '/services/unity-game-development/',
  },
]
