export interface ServicePage {
  serviceId: string
  label: string
  title: string
  description: string
  heading: string
  intro: string
  audience: string
  deliverables: { title: string; body: string }[]
  brief: string[]
  process: string[]
  work: { title: string; body: string; href: string; image?: string }[]
  faqs: { question: string; answer: string }[]
}

export const servicePages: ServicePage[] = [
  {
    serviceId: 'video',
    label: 'Video Editing',
    title: 'Video Editor in Sri Lanka | Reels & Shorts | Haritha Himal',
    description: 'Hire Haritha Himal for Instagram Reels, YouTube Shorts, TikTok and Facebook video editing. Explore editing work, view the Fiverr gig or discuss your brief.',
    heading: 'Video editing for Reels, Shorts and social stories.',
    intro: 'I am Haritha Himal, a freelance video editor based in Sri Lanka. I turn footage into social videos, product edits and visual stories using Premiere Pro, DaVinci Resolve and After Effects. I work with clients locally and worldwide.',
    audience: 'For creators sharing a story, businesses presenting a product and teams that need an editor to shape their footage into a clear, watchable video.',
    deliverables: [
      { title: 'Short-form video editing', body: 'Edits for Instagram Reels, YouTube Shorts, TikTok and Facebook Reels, with pacing, framing and a clear opening suited to your audience.' },
      { title: 'Captions, sound and colour', body: 'Discuss readable captions, music, dialogue cleanup and colour correction as part of your brief. Share brand references and any licensed assets you want used.' },
      { title: 'Motion graphics and VFX', body: 'For edits that need titles, product animation or compositing, we can define the effects and motion work before the project starts.' },
    ],
    brief: ['Your footage and any logo or brand assets', 'The platform, aspect ratio and target video length', 'A reference edit, caption requirements and preferred style', 'Your deadline and the number of videos needed'],
    process: ['Share your footage, goals and reference style.', 'Agree the editing scope, deliverables, timeline and revision plan.', 'Review the edit and receive the agreed export formats.'],
    work: [
      { title: 'Fashion Edit', body: 'A short-form fashion video from my editing showreel.', href: '/#showreel', image: '/showreel/fashion-edit.webp' },
      { title: 'City VFX Sequence', body: 'A compositing and visual-effects sequence from my long-form collection.', href: '/#showreel', image: '/showreel/city-vfx.webp' },
    ],
    faqs: [
      { question: 'Can you edit videos for different social platforms?', answer: 'Yes. Tell me whether you need Instagram Reels, YouTube Shorts, TikTok or Facebook Reels, along with the aspect ratio and duration. Multiple versions can be included in the agreed scope.' },
      { question: 'What should I send before ordering?', answer: 'Share your footage, a reference video, the intended platform and your deadline. Captions, music licensing, effects and extra versions should be discussed before the order.' },
      { question: 'How much does video editing cost?', answer: 'Check the Fiverr gig for current packages. Custom pricing depends on footage length, edit complexity and deliverables; send a brief so the scope can be confirmed first.' },
    ],
  },
  {
    serviceId: 'game',
    label: 'Unity Game Development',
    title: 'Unity Game Developer in Sri Lanka | Haritha Himal',
    description: 'Unity game development and playable 2D and 3D prototypes by Haritha Himal in Sri Lanka. Explore project repositories and discuss your game idea or Fiverr order.',
    heading: 'Unity game development, from idea to playable prototype.',
    intro: 'I am Haritha Himal, a Unity game developer based in Sri Lanka. I build 2D and 3D prototypes with C#, combining gameplay programming, interface design and 3D art to help you test an idea in a playable build.',
    audience: 'For founders testing a game concept, creators exploring an interactive experience and teams that need a focused prototype before committing to a larger production.',
    deliverables: [
      { title: 'Core gameplay prototypes', body: 'Define a small playable loop, player controls and the mechanics needed to test your concept. Start with the most important interaction and expand after review.' },
      { title: '2D and 3D Unity development', body: 'Gameplay scripting in C#, scene setup, interface work and asset integration can be scoped around your target platform and existing Unity project.' },
      { title: 'Art and interaction together', body: 'My Blender and UI background supports character, environment and interface work where the prototype needs it. Confirm which assets are supplied and which need to be created.' },
    ],
    brief: ['A short game concept and the core mechanic to test', 'Your target platform and preferred Unity version', 'Existing assets, source files and reference games', 'Required features, milestones and deadline'],
    process: ['Describe the game loop and choose the features for the first prototype.', 'Confirm the Unity version, platform, assets and milestone deliverables.', 'Review a playable build, refine the agreed mechanics and arrange the handover.'],
    work: [
      { title: 'Astronaut Game', body: 'A Unity and C# project combining game development and 3D art. Explore the source and project history.', href: 'https://github.com/GMHhimal/Astronault-Project-MPM' },
      { title: 'Nursing VR Game', body: 'A VR training research project in development. The team repository shows the current source and progress.', href: 'https://github.com/Seniduni/Research-Project-J26-IM-304' },
    ],
    faqs: [
      { question: 'Do you develop both 2D and 3D Unity games?', answer: 'Yes. The first step is to define the mechanics, art needs and target platform so the project can be scoped realistically.' },
      { question: 'Can we start with a small playable prototype?', answer: 'Yes. A focused prototype is a useful way to test the core game loop. Share your idea and identify the interactions that must be playable in the first version.' },
      { question: 'Are source code and game assets included?', answer: 'Confirm the source-code handover, asset licences, build platform and deliverables before ordering. These depend on the package or custom scope you choose.' },
    ],
  },
  {
    serviceId: '3d',
    label: '3D Character Modeling',
    title: '3D Character Modeling & Rigging | Haritha Himal, Sri Lanka',
    description: '3D character modeling, Blender sculpting, texturing and rigging by Haritha Himal in Sri Lanka. Explore 3D work and discuss a model for your game or animation.',
    heading: '3D characters shaped for your game or animation.',
    intro: 'I am Haritha Himal, a 3D artist based in Sri Lanka. I work in Blender on character modeling, sculpting, texturing and rigging, connecting the visual design of a character with its intended use in a game, animation or 3D production.',
    audience: 'For game developers building a cast, animators who need a character prepared for movement and creators turning a character concept into a 3D asset.',
    deliverables: [
      { title: 'Character modeling and sculpting', body: 'Build a character from your concept art, reference sheet or agreed visual direction. The style and level of detail should match the purpose of the asset.' },
      { title: 'Texturing and materials', body: 'Discuss UVs, texture resolution, materials and the look needed for your renderer or engine. References help keep the character consistent with the rest of your project.' },
      { title: 'Rigging and asset preparation', body: 'Define posing or animation needs, rig requirements and export formats before production. For game assets, agree polygon and texture budgets for the target engine.' },
    ],
    brief: ['Character concept art, reference images and desired style', 'Whether the model is for a game, animation or rendering', 'Polygon budget, texture resolution and rig requirements', 'File formats, target software or engine, and deadline'],
    process: ['Review the references, character style and technical requirements.', 'Agree the modeling, texturing and rigging scope before work begins.', 'Review the agreed stages and prepare the model for the confirmed handover format.'],
    work: [
      { title: '3D art portfolio', body: 'Browse my ArtStation work for examples of my 3D art and visual style.', href: 'https://gmhhimal4.artstation.com/' },
      { title: 'Games and 3D projects', body: 'See how 3D art connects with Unity projects and interactive work in my main portfolio.', href: '/#work' },
    ],
    faqs: [
      { question: 'Can you model a character from my reference images?', answer: 'Yes. Send concept art or references and explain the intended use. We will confirm the style, complexity and technical requirements before starting.' },
      { question: 'Can a model be prepared for Unity or animation?', answer: 'Discuss the target engine, polygon budget, materials and rig needs in your brief. Modeling, texturing and rigging deliverables depend on the agreed scope.' },
      { question: 'Which files will I receive?', answer: 'Confirm the Blender source file, export formats, texture files and rig requirements before ordering. Check the current Fiverr packages or ask for a custom scope.' },
    ],
  },
]
