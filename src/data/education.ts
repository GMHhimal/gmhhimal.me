export interface Education {
  title: string
  school: string
  period: string
  detail: string
}

export const education: Education[] = [
  {
    title: 'BSc (Hons) in Information Technology',
    school: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: 'Aug 2023 — Oct 2026',
    detail: 'Specialising in Interactive Media.',
  },
  {
    title: '3D Modelling & Animation Course',
    school: 'Professional course',
    period: 'Jan 2022 — Aug 2022',
    detail: 'Modelling, texturing, lighting and animation.',
  },
  {
    title: 'GCE Advanced & Ordinary Level',
    school: 'H/Rajapakshe Central College, Weeraketiya',
    period: 'Jan 2011 — Nov 2020',
    detail: 'A/L Biology stream. O/L 5 A passes and 4 B passes, including an A for English.',
  },
]

export const volunteering = [
  'SLIIT Gaming Community — Graphic Department',
  'SLIIT Mozilla Club — Graphic Department',
]

export interface Certification {
  title: string
  issuer: string
  date?: string
  detail: string
  href?: string
}

export const certifications: Certification[] = [
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Udemy · Dr. Angela Yu',
    date: '27 May 2025',
    detail: 'HTML, CSS, JavaScript, Node.js, Express, MongoDB, PostgreSQL, React and Web3 fundamentals.',
    href: 'https://www.udemy.com/certificate/UC-4e22fdc8-dc0c-4dff-bc48-b78ae97c8537/',
  },
  {
    title: 'Digital Marketing Fundamentals',
    issuer: 'Google Digital Garage',
    detail: 'Search, social, content and analytics basics for growing a business online.',
  },
  {
    title: 'AI Based Digital Marketing',
    issuer: 'Google Digital Garage',
    detail: 'Using AI tools to plan, create and measure digital campaigns.',
  },
  {
    title: 'Google Ads',
    issuer: 'Skillshare',
    detail: 'Campaign structure, keyword strategy and performance tracking in Google Ads.',
  },
]
