/**
 * Playground / The Lab items. `kind` picks the little interactive toy rendered on the card.
 * Add `media: '/lab/<file>.mp4'` (public/lab/) to show your own clip instead.
 */
export type LabKind = 'orb-game' | 'flow-field' | 'cube' | 'type-motion' | 'ui-toggle' | 'vfx-glitch'

export interface LabItem {
  title: string
  note: string
  kind: LabKind
  media?: string
  /** position on the scattered canvas, in % of the canvas size */
  x: number
  y: number
  rotate: number
  depth: number
}

export const labItems: LabItem[] = [
  { title: 'Logo Bounce', note: 'Small game · click to keep it up', kind: 'orb-game', x: 2, y: 4, rotate: -3, depth: 0.9 },
  { title: 'Flow field', note: 'Creative coding · hover and move', kind: 'flow-field', x: 50, y: 0, rotate: 2, depth: 0.5 },
  { title: 'Logo spin', note: '3D study · drag to turn', kind: 'cube', x: 34, y: 40, rotate: -1.5, depth: 1.2 },
  { title: 'Kinetic type', note: 'Motion test · hover', kind: 'type-motion', x: 68, y: 32, rotate: 3, depth: 0.7 },
  { title: 'Switch concept', note: 'UI concept · press it', kind: 'ui-toggle', x: 4, y: 62, rotate: 2.5, depth: 0.6 },
  { title: 'RGB split', note: 'VFX experiment · hover', kind: 'vfx-glitch', x: 62, y: 68, rotate: -2, depth: 1 },
]
