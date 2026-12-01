import * as THREE from 'three'
import { skills, skillGroups } from '@/data/skills'
import { mulberry32 } from '@/components/three/coins'
import { clamp, easeInOut, lerp, range } from '@/lib/motion'

/**
 * Everything in the bowl sequence is a pure function of scroll progress `p` (0–1),
 * so scrubbing backwards replays it exactly. "Physics" is pre-calculated: gravity
 * fall, two decaying bounces, and a heap packed bottom-up inside the glass.
 */

// ---- scene constants (avatar-local units, avatar ~3.6 tall, faces +Z) ----
export const BOWL_R = 0.34
export const BOWL_CENTER = new THREE.Vector3(0, 1.8, 0.64)
export const BOWL_OPEN_ANGLE = THREE.MathUtils.degToRad(48) // rim latitude
export const BOWL_BOTTOM_ANGLE = THREE.MathUtils.degToRad(-74)

// ---- phase boundaries ----
export const PHASE = {
  dropStart: 0.03,
  dropEnd: 0.72,
  levitate: [0.72, 0.82] as const,
  dissolve: [0.79, 0.9] as const,
  arms: [0.84, 0.95] as const,
  escape: [0.82, 0.95] as const,
  final: 0.92,
}

const groupIds = skillGroups.map((g) => g.id)
const groupWindow = (PHASE.dropEnd - PHASE.dropStart) / groupIds.length

export interface CoinPlan {
  index: number
  start: number
  end: number
  from: THREE.Vector3
  rest: THREE.Vector3
  restQ: THREE.Quaternion
  spin: THREE.Vector3
  ring: number
  phase: number
}

/** Bottom-up heap inside the bowl. */
function packRestPositions(count: number) {
  const rnd = mulberry32(42)
  const inner = BOWL_R - 0.08
  const topY = Math.sin(BOWL_OPEN_ANGLE) * BOWL_R - 0.04
  const cands: THREE.Vector3[] = []
  for (let i = 0; i < 6000; i++) {
    const v = new THREE.Vector3((rnd() * 2 - 1) * inner, (rnd() * 2 - 1) * inner, (rnd() * 2 - 1) * inner)
    if (v.length() > inner || v.y > topY) continue
    cands.push(v)
  }
  cands.sort((a, b) => a.y - b.y)
  const out: THREE.Vector3[] = []
  let minD = 0.12
  while (out.length < count && minD > 0.05) {
    for (const c of cands) {
      if (out.length >= count) break
      if (out.every((o) => o.distanceTo(c) >= minD)) out.push(c)
    }
    minD -= 0.01
  }
  return out.slice(0, count)
}

export const coinPlans: CoinPlan[] = (() => {
  const rnd = mulberry32(9)
  const rests = packRestPositions(skills.length)
  // a heap fills from the bottom: the first coin dropped takes the lowest slot
  const ringCount = [0, 0, 0]
  const plans = skills.map((s, i) => {
    const g = groupIds.indexOf(s.group)
    const inGroup = skills.filter((k) => k.group === s.group)
    const j = inGroup.indexOf(s)
    const g0 = PHASE.dropStart + g * groupWindow
    const start = g0 + (j / inGroup.length) * groupWindow * 0.62
    const end = start + groupWindow * 0.42
    const rest = rests[i].clone().add(BOWL_CENTER)
    const open = Math.cos(BOWL_OPEN_ANGLE) * BOWL_R * 0.55
    const a = rnd() * Math.PI * 2
    const from = new THREE.Vector3(BOWL_CENTER.x + Math.cos(a) * open * rnd(), BOWL_CENTER.y + 4.2 + rnd() * 0.6, BOWL_CENTER.z + Math.sin(a) * open * rnd())
    // resting tilt: mostly flat, leaning toward the camera so prints are readable
    const restQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.55 + rnd() * 0.5, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.7))
    const spin = new THREE.Vector3((rnd() - 0.5) * 9, (rnd() - 0.5) * 6, (rnd() - 0.5) * 9)
    const ring = i % 3
    const phase = ringCount[ring]++
    return { index: i, start, end, from, rest, restQ, spin, ring, phase }
  })
  return plans
})()

export const ringSize = [0, 1, 2].map((r) => coinPlans.filter((c) => c.ring === r).length)

/** Gravity fall then two decaying bounces. Returns height offset factor and settle 0–1. */
export function dropCurve(t: number) {
  const T = 0.6
  if (t <= 0) return { fall: 0, bounce: 0, settle: 0 }
  if (t < T) {
    const s = t / T
    return { fall: s * s, bounce: 0, settle: 0 }
  }
  const s = (t - T) / (1 - T)
  const b = Math.abs(Math.sin(s * Math.PI * 2)) * Math.pow(1 - s, 2) * (s < 0.5 ? 0.18 : 0.07)
  return { fall: 1, bounce: b, settle: s }
}

// ---- orbits ----
export const ORBIT_CENTER = new THREE.Vector3(0, 1.95, 0)
export const RINGS = [
  { r: 1.45, tilt: new THREE.Euler(0.32, 0, 0.18), speed: 0.42 },
  { r: 2.25, tilt: new THREE.Euler(-0.28, 0, -0.22), speed: -0.27 },
  { r: 3.05, tilt: new THREE.Euler(0.52, 0, 0.36), speed: 0.17 },
]
const ringQ = RINGS.map((r) => new THREE.Quaternion().setFromEuler(r.tilt))

export function orbitPosition(plan: CoinPlan, time: number, out: THREE.Vector3) {
  const ring = RINGS[plan.ring]
  const a = (plan.phase / ringSize[plan.ring]) * Math.PI * 2 + time * ring.speed
  out.set(Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r).applyQuaternion(ringQ[plan.ring]).add(ORBIT_CENTER)
  return out
}

// ---- camera ----
interface CamKey {
  p: number
  pos: [number, number, number]
  look: [number, number, number]
}
const desktopKeys: CamKey[] = [
  { p: 0, pos: [-1.1, 2.75, 6.9], look: [-1.25, 2.0, 0.6] },
  { p: 0.72, pos: [-0.5, 2.7, 6.4], look: [-1.1, 2.0, 0.6] },
  { p: 0.8, pos: [0.0, 2.6, 3.0], look: [0.0, 1.85, 0.64] },
  { p: 0.9, pos: [0.0, 2.4, 10.4], look: [-1.6, 1.9, 0] },
  { p: 1, pos: [0.5, 2.3, 11.0], look: [-2.2, 1.85, 0] },
]
const mobileKeys: CamKey[] = [
  { p: 0, pos: [0, 3.0, 9.0], look: [0, 2.65, 0.6] },
  { p: 0.72, pos: [0, 2.95, 8.6], look: [0, 2.6, 0.6] },
  { p: 0.8, pos: [0, 2.6, 3.6], look: [0, 2.0, 0.64] },
  { p: 0.9, pos: [0, 2.8, 12.5], look: [0, 1.4, 0] },
  { p: 1, pos: [0, 2.8, 13], look: [0, 1.35, 0] },
]

export function cameraAt(p: number, mobile: boolean, pos: THREE.Vector3, look: THREE.Vector3) {
  const keys = mobile ? mobileKeys : desktopKeys
  let i = 0
  while (i < keys.length - 2 && p > keys[i + 1].p) i++
  const a = keys[i]
  const b = keys[i + 1]
  const t = easeInOut(clamp((p - a.p) / (b.p - a.p)))
  pos.set(lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t))
  look.set(lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t))
}

/** Hands: gripping the bowl, then opening outwards once it dissolves. */
/** Coins shrink to fit the bowl and grow back to full size in orbit. */
export const COIN_SCALE_IN_BOWL = 0.62

const BOWL_HOLD = new THREE.Vector3()
/**
 * Hands cradle the bowl from underneath (palms up, fingers curled around the glass),
 * then open outwards, palms up, as the skills fly out.
 */
export function handTargets(
  p: number,
  left: THREE.Vector3,
  right: THREE.Vector3,
  leftDir?: THREE.Vector3,
  rightDir?: THREE.Vector3,
  leftPalm?: THREE.Vector3 | null,
  rightPalm?: THREE.Vector3 | null,
) {
  const k = easeInOut(range(p, PHASE.arms[0], PHASE.arms[1]))
  // wrists sit under the lower sides of the bowl, a little behind its centre
  const a = THREE.MathUtils.degToRad(52)
  const holdX = Math.cos(a) * BOWL_R * 0.88
  const holdY = BOWL_CENTER.y - Math.sin(a) * BOWL_R - 0.03
  const holdZ = BOWL_CENTER.z - 0.1
  left.set(lerp(-holdX, -0.82, k), lerp(holdY, 1.95, k), lerp(holdZ, 0.45, k))
  right.set(lerp(holdX, 0.82, k), lerp(holdY, 1.95, k), lerp(holdZ, 0.45, k))
  // fingers point forward and in, under the glass; when open they point outwards
  leftDir?.set(lerp(0.55, -0.85, k), lerp(0.25, 0.25, k), lerp(1, 0.45, k)).normalize()
  rightDir?.set(lerp(-0.55, 0.85, k), lerp(0.25, 0.25, k), lerp(1, 0.45, k)).normalize()
  // palms face the bowl's centre, then the sky
  BOWL_HOLD.copy(BOWL_CENTER)
  leftPalm?.set(lerp(BOWL_HOLD.x, left.x, k), lerp(BOWL_HOLD.y, left.y + 2, k), lerp(BOWL_HOLD.z, left.z, k))
  rightPalm?.set(lerp(BOWL_HOLD.x, right.x, k), lerp(BOWL_HOLD.y, right.y + 2, k), lerp(BOWL_HOLD.z, right.z, k))
}

export const groupIndexAt = (p: number) => clamp(Math.floor((p - PHASE.dropStart) / groupWindow), -1, groupIds.length - 1)
export const coinsLandedAt = (p: number) => coinPlans.filter((c) => p >= c.end - 0.01).length
