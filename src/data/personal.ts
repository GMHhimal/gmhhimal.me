/**
 * Personal details used across the site.
 *
 * ASSET SLOTS (replace the files, keep the names, nothing else to change):
 *   src/assets/images/portrait-cutout.png  -> hero cutout (transparent background)
 *   src/assets/models/character.glb         -> your 3D character (Mixamo-rigged GLB, see `useCharacterModel`)
 *   public/cv/Haritha-Himal-CV.pdf          -> "Download CV" button
 */
import portraitCutout from '@/assets/images/portrait-cutout.png'
import characterGlb from '@character?url'

/**
 * Switch the 3D scenes from the built-in placeholder to the GLB character.
 * Any Mixamo-rigged GLB works: it is auto-scaled and grounded, and its arms, hands,
 * head and glasses are driven in code. Compress a new model first:
 *   npx gltf-transform optimize in.glb src/assets/models/character.glb \
 *     --compress meshopt --texture-compress webp --texture-size 1024 --simplify false
 */
const useCharacterModel = true

export const personal = {
  fullName: 'GM Haritha Himal',
  shortName: 'Haritha Himal',
  firstName: 'Haritha',
  monogram: 'HH',
  location: 'Malabe, Colombo, Sri Lanka',
  email: 'harithah2018@gmail.com',
  phoneDisplay: '078 288 1013',
  phoneInternational: '+94782881013',
  whatsappUrl: 'https://wa.me/94782881013?text=Hello%20Haritha%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  fiverrUrl: 'https://www.fiverr.com/haritha2021',
  available: true,
  roles: ['Creative Developer', 'UI/UX Designer', 'Motion Designer', '3D Artist', 'Game Developer'],
  statement:
    'I blend design, code, motion and 3D to build websites, apps and games that people remember.',
  heroWords: ['Design', 'Code', 'Motion', '3D', 'Games'],
  portraitCutout,
  avatarModel: (useCharacterModel ? characterGlb : null) as string | null,
  cvUrl: './cv/Haritha-Himal-CV.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/galla-manage-haritha-himal-93935323b/' },
    { label: 'GitHub', href: 'https://github.com/GMHhimal' },
    { label: 'ArtStation', href: 'https://gmhhimal4.artstation.com/' },
  ],
  about: {
    headline: ['One person.', 'Multiple creative worlds.'],
    body: [
      "I'm an Interactive Media undergraduate at SLIIT, finishing my BSc (Hons) in Information Technology in 2026. I started with 3D in 2018, freelancing for clients on Fiverr and Upwork, and moved into full-stack development in 2022.",
      'Today I work across annual-report motion design, broadcast VFX, product UI and web builds, and I make 2D and 3D games in Unity and Unreal Engine 5. Each discipline feeds the others, so the interface, the motion and the code are designed together.',
    ],
    fragments: [
      'Creative Developer',
      'Designer',
      'Animator',
      '3D Artist',
      'Game Developer',
      'Builder',
      'Problem Solver',
      'Video Editor',
      'VFX Artist',
    ],
  },
}

export type Personal = typeof personal
