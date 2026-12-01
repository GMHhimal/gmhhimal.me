/**
 * Skills shown as "coins" in the glass bowl, the orbit and the Tool Universe.
 * Order matters: coins drop into the bowl group by group, in this order.
 * `code` is the 1–2 letter mark printed on the coin (no brand logos are used).
 */
export type SkillGroup =
  | 'Design'
  | 'UI/UX'
  | 'Motion & Video'
  | '3D'
  | 'Games'
  | 'Frontend'
  | 'Backend & Tools'

export interface Skill {
  name: string
  code: string
  group: SkillGroup
}

export const skillGroups: { id: SkillGroup; caption: string }[] = [
  { id: 'Design', caption: 'Graphic design, layout and brand work' },
  { id: 'UI/UX', caption: 'Research, flows, wireframes and interfaces' },
  { id: 'Motion & Video', caption: 'Motion graphics, editing and VFX' },
  { id: '3D', caption: 'Modelling, texturing and animation' },
  { id: 'Games', caption: '2D and 3D games in Unity and Unreal' },
  { id: 'Frontend', caption: 'Interfaces that run in the browser' },
  { id: 'Backend & Tools', caption: 'APIs, databases, mobile and delivery' },
]

export const skills: Skill[] = [
  // Design
  { name: 'Photoshop', code: 'Ps', group: 'Design' },
  { name: 'Illustrator', code: 'Ai', group: 'Design' },
  { name: 'InDesign', code: 'Id', group: 'Design' },
  { name: 'Graphic Design', code: 'Gd', group: 'Design' },
  // UI/UX
  { name: 'Figma', code: 'Fg', group: 'UI/UX' },
  { name: 'Adobe XD', code: 'Xd', group: 'UI/UX' },
  { name: 'UI/UX Design', code: 'Ux', group: 'UI/UX' },
  { name: 'Wireframing', code: 'Wf', group: 'UI/UX' },
  // Motion & Video
  { name: 'After Effects', code: 'Ae', group: 'Motion & Video' },
  { name: 'Premiere Pro', code: 'Pr', group: 'Motion & Video' },
  { name: 'DaVinci Resolve', code: 'Dv', group: 'Motion & Video' },
  { name: 'Motion Graphics', code: 'Mg', group: 'Motion & Video' },
  { name: 'VFX', code: 'Vx', group: 'Motion & Video' },
  // 3D
  { name: 'Blender', code: 'Bl', group: '3D' },
  { name: '3D Modelling', code: 'Md', group: '3D' },
  { name: '3D Animation', code: 'An', group: '3D' },
  // Games
  { name: 'Unity', code: 'Un', group: 'Games' },
  { name: 'Unreal Engine 5', code: 'U5', group: 'Games' },
  { name: 'C#', code: 'C#', group: 'Games' },
  { name: 'Blueprints', code: 'Bp', group: 'Games' },
  { name: 'Game Design', code: 'Gm', group: 'Games' },
  // Frontend
  { name: 'React', code: 'Re', group: 'Frontend' },
  { name: 'JavaScript', code: 'Js', group: 'Frontend' },
  { name: 'TypeScript', code: 'Ts', group: 'Frontend' },
  { name: 'HTML & CSS', code: 'Hc', group: 'Frontend' },
  { name: 'WordPress', code: 'Wp', group: 'Frontend' },
  // Backend & Tools
  { name: 'Node.js', code: 'No', group: 'Backend & Tools' },
  { name: 'MongoDB', code: 'Mo', group: 'Backend & Tools' },
  { name: 'Spring Boot', code: 'Sb', group: 'Backend & Tools' },
  { name: 'PHP', code: 'Ph', group: 'Backend & Tools' },
  { name: 'Laravel', code: 'Lv', group: 'Backend & Tools' },
  { name: 'Android', code: 'Ad', group: 'Backend & Tools' },
  { name: 'Git & GitHub', code: 'Gt', group: 'Backend & Tools' },
  { name: 'Cloud Computing', code: 'Cl', group: 'Backend & Tools' },
]

/** Visual style per group — kept inside the white / mint / green / ink palette. */
export const groupStyle: Record<SkillGroup, { cap: string; ink: string; edge: string }> = {
  Design: { cap: '#FFFFFF', ink: '#08783F', edge: '#E3EBE6' },
  'UI/UX': { cap: '#EAF8EF', ink: '#07110B', edge: '#CFE9D9' },
  'Motion & Video': { cap: '#19C463', ink: '#FFFFFF', edge: '#0BAF57' },
  '3D': { cap: '#F7FAF8', ink: '#07110B', edge: '#19C463' },
  Games: { cap: '#07110B', ink: '#19C463', edge: '#1D2A22' },
  Frontend: { cap: '#FFFFFF', ink: '#07110B', edge: '#19C463' },
  'Backend & Tools': { cap: '#08783F', ink: '#EAF8EF', edge: '#065E31' },
}
