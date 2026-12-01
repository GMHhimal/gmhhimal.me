/**
 * Captions shown around the glass bowl while skills fall in.
 * `at` is the scroll progress (0–1) through the bowl section where the caption appears.
 * Edit freely — nothing about years is hardcoded in components.
 */
export interface TimelineNote {
  at: number
  year: string
  text: string
}

export const bowlTimeline: TimelineNote[] = [
  { at: 0.0, year: '2018', text: 'Started freelancing as a 3D designer on Fiverr and Upwork.' },
  { at: 0.2, year: '2020', text: 'Finished school in the A/L Biology stream, kept designing on the side.' },
  { at: 0.36, year: '2022', text: 'Completed a 3D Modelling & Animation course and began full-stack development.' },
  { at: 0.5, year: '2023', text: 'Joined SLIIT to study IT, specialising in Interactive Media.' },
  { at: 0.62, year: '2025', text: 'Motion design at Smart Media, VFX for Supreme TV, web builds for 360 Technologies.' },
  { at: 0.8, year: '2026', text: 'Design × Development × Motion × 3D, in one practice.' },
]
