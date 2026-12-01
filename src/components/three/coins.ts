import * as THREE from 'three'
import { groupStyle, type Skill } from '@/data/skills'

/**
 * Skill "coins": a short cylinder whose caps carry a printed mark (e.g. "Fg" / Figma).
 * Textures are drawn once on a canvas and cached, then shared by every scene.
 */
export const COIN_RADIUS = 0.105
export const COIN_THICKNESS = 0.038

let geometry: THREE.CylinderGeometry | null = null
export function coinGeometry() {
  if (!geometry) geometry = new THREE.CylinderGeometry(COIN_RADIUS, COIN_RADIUS, COIN_THICKNESS, 48, 1)
  return geometry
}

const cache = new Map<string, THREE.Material[]>()

function drawCap(skill: Skill) {
  const style = groupStyle[skill.group]
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')!
  g.fillStyle = style.cap
  g.fillRect(0, 0, s, s)
  // engraved ring
  g.strokeStyle = style.ink
  g.globalAlpha = 0.22
  g.lineWidth = 3
  g.beginPath()
  g.arc(s / 2, s / 2, s * 0.43, 0, Math.PI * 2)
  g.stroke()
  g.globalAlpha = 1
  // mark
  g.fillStyle = style.ink
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `800 ${skill.code.length > 2 ? 74 : 92}px Archivo, "Arial Narrow", Arial, sans-serif`
  g.fillText(skill.code, s / 2, s / 2 - 10)
  // name
  const name = skill.name.length > 14 ? skill.name.slice(0, 13) + '…' : skill.name
  g.font = `600 ${name.length > 11 ? 19 : 22}px "Hanken Grotesk", system-ui, sans-serif`
  g.globalAlpha = 0.75
  g.fillText(name, s / 2, s / 2 + 52)
  g.globalAlpha = 1
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  // cylinder cap UVs are rotated; turn the print upright when the coin faces the camera
  tex.center.set(0.5, 0.5)
  tex.rotation = Math.PI / 2
  return tex
}

/** [side, top cap, bottom cap] materials for a skill. */
export function coinMaterials(skill: Skill): THREE.Material[] {
  const hit = cache.get(skill.name)
  if (hit) return hit
  const style = groupStyle[skill.group]
  const tex = drawCap(skill)
  const side = new THREE.MeshStandardMaterial({ color: style.edge, roughness: 0.32, metalness: 0.35 })
  const cap = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38, metalness: 0.02 })
  const mats = [side, cap, cap]
  cache.set(skill.name, mats)
  return mats
}

/** Wait for webfonts so the canvas prints use Archivo / Hanken Grotesk. */
export const fontsReady = () =>
  (document as Document & { fonts?: FontFaceSet }).fonts?.ready.then(() => undefined) ?? Promise.resolve()

/** Small deterministic PRNG so layouts are identical on every load. */
export function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
