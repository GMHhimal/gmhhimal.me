export interface Experience {
  company: string
  role: string
  period: string
  type: string
  points: string[]
}

export const experience: Experience[] = [
  {
    company: 'Smart Media — The Annual Report Company (Pvt) Ltd',
    role: 'Motion & Visual Designer',
    period: 'Sep 2025 — Present',
    type: 'Full time',
    points: [
      'Design and produce annual-report visuals for banking clients.',
      'Create motion graphics and video content that accompany each report.',
      'Lay out report pages to a professional publishing standard.',
    ],
  },
  {
    company: '360 Technologies (Pvt) Ltd',
    role: 'Web, UI/UX & Full-Stack Developer',
    period: '2025 — Present',
    type: 'Freelance',
    points: [
      'Design UI/UX and build responsive web applications with modern stacks.',
      'Handle full-stack development and keep each site visually consistent.',
      'Work with executives to deliver content tailored to the business.',
    ],
  },
  {
    company: 'Supreme TV Projects',
    role: '3D Designer · VFX · GFX · Video Editor',
    period: '2025',
    type: 'Project based',
    points: [
      'Build 3D elements and on-screen graphics for broadcast.',
      'Composite VFX shots and edit programme footage.',
    ],
  },
  {
    company: 'Independent',
    role: 'Full-Stack Developer',
    period: '2022 — Present',
    type: 'Freelance',
    points: [
      'Develop responsive web applications end to end (MERN, Spring Boot, PHP/Laravel).',
      'Maintain site appearance and deliver content shaped with each client.',
    ],
  },
  {
    company: 'Fiverr & Upwork',
    role: 'Freelance 3D Designer',
    period: '2018 — Present',
    type: 'Freelance',
    points: [
      'Design and develop 3D assets for digital media, interactive content and websites.',
      'Integrate 3D visuals into website designs with creative teams.',
      'Keep branding and aesthetics consistent across executive-level content.',
    ],
  },
]
