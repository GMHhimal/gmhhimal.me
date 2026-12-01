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
    title: '3D Design & Animation',
    description: 'Product shots, environments and characters modelled, lit and animated in Blender for screens and the web.',
    icon: '3d',
    tools: ['Blender'],
    projects: ['3d-works', '3d-2d-designs'],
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
    title: 'Video Editing / VFX',
    description: 'Editing, compositing and broadcast graphics for TV and social, from rough cut to final grade.',
    icon: 'video',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    projects: ['supreme-tv-vfx'],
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
    title: 'Game / Interactive Experiences',
    description: '2D and 3D games and interactive pieces built in Unity and Unreal Engine 5, from prototype to playable build.',
    icon: 'game',
    tools: ['Unity', 'Unreal Engine 5', 'C#', 'Blueprints'],
    projects: ['lost-world-studio'],
  },
]
