import { Component, Suspense, useLayoutEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import { RiggedAvatar } from './RiggedAvatar'
import { mulberry32 } from './coins'
import { personal } from '@/data/personal'

/**
 * Stylised stand-in for Haritha's 3D character: dark suit, light shirt, peach tie,
 * rectangular glasses and curly dark hair. Arms use two-bone IK, so any scene can
 * drive the hands by moving `pose.current.left / right` (avatar-local coordinates).
 *
 * The real character (GLB) is configured in src/data/personal.ts; this placeholder is only
 * used if that model is switched off or fails to load.
 */
export interface AvatarPose {
  left: THREE.Vector3
  right: THREE.Vector3
  /** optional finger direction per hand (rigged models only), avatar-local */
  leftHandDir?: THREE.Vector3
  rightHandDir?: THREE.Vector3
  /** optional point each palm should face (rigged models only), avatar-local */
  leftPalm?: THREE.Vector3 | null
  rightPalm?: THREE.Vector3 | null
  /** 0–1 finger curl toward the palm (rigged models only) */
  curl?: number
  headYaw: number
  headPitch: number
  /** forward lean of the upper body in radians (rigged models) */
  lean?: number
  /** freeze idle motion (reduced motion) */
  still?: boolean
}

export const makePose = (): AvatarPose => ({
  left: new THREE.Vector3(-0.6, 1.55, 0.35),
  right: new THREE.Vector3(0.6, 1.55, 0.35),
  leftHandDir: new THREE.Vector3(),
  rightHandDir: new THREE.Vector3(),
  leftPalm: null,
  rightPalm: null,
  curl: 0,
  headYaw: 0,
  headPitch: 0,
})

const SHOULDER_Y = 2.74
const SHOULDER_X = 0.45
const UPPER = 0.6
const LOWER = 0.56

const C = {
  suit: '#2a2f33',
  trousers: '#24282b',
  shirt: '#efe6da',
  tie: '#e2a77f',
  skin: '#a36b4b',
  hair: '#121413',
  frame: '#0f1110',
  shoe: '#0c0d0d',
}

const Y = new THREE.Vector3(0, 1, 0)
const tmpDir = new THREE.Vector3()
const tmpPerp = new THREE.Vector3()

/** Place a unit cylinder so it spans a → b. */
function placeSegment(mesh: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) {
  tmpDir.subVectors(b, a)
  const len = tmpDir.length()
  mesh.position.copy(a).addScaledVector(tmpDir, 0.5)
  mesh.quaternion.setFromUnitVectors(Y, tmpDir.normalize())
  mesh.scale.set(1, len, 1)
}

/** Analytic two-bone IK. Writes the elbow position into `elbow` and returns the reachable hand. */
function solveArm(shoulder: THREE.Vector3, target: THREE.Vector3, pole: THREE.Vector3, elbow: THREE.Vector3, hand: THREE.Vector3) {
  tmpDir.subVectors(target, shoulder)
  let d = tmpDir.length()
  d = THREE.MathUtils.clamp(d, Math.abs(UPPER - LOWER) + 0.01, UPPER + LOWER - 0.001)
  tmpDir.normalize()
  const cosA = (UPPER * UPPER + d * d - LOWER * LOWER) / (2 * UPPER * d)
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA))
  tmpPerp.copy(pole).addScaledVector(tmpDir, -pole.dot(tmpDir)).normalize()
  elbow.copy(shoulder).addScaledVector(tmpDir, UPPER * cosA).addScaledVector(tmpPerp, UPPER * sinA)
  hand.copy(shoulder).addScaledVector(tmpDir, d)
}

function Limb({ side, pose, mats }: { side: 1 | -1; pose: MutableRefObject<AvatarPose>; mats: Record<string, THREE.Material> }) {
  const upper = useRef<THREE.Mesh>(null)
  const lower = useRef<THREE.Mesh>(null)
  const elbowJ = useRef<THREE.Mesh>(null)
  const hand = useRef<THREE.Mesh>(null)
  const cuff = useRef<THREE.Mesh>(null)
  const v = useMemo(
    () => ({
      shoulder: new THREE.Vector3(side * SHOULDER_X, SHOULDER_Y, 0),
      pole: new THREE.Vector3(side * 0.8, -0.6, -0.9).normalize(),
      elbow: new THREE.Vector3(),
      hand: new THREE.Vector3(),
      wrist: new THREE.Vector3(),
    }),
    [side],
  )

  useFrame(() => {
    const target = side === -1 ? pose.current.left : pose.current.right
    solveArm(v.shoulder, target, v.pole, v.elbow, v.hand)
    v.wrist.copy(v.hand).sub(v.elbow).multiplyScalar(0.86).add(v.elbow)
    if (upper.current) placeSegment(upper.current, v.shoulder, v.elbow)
    if (lower.current) placeSegment(lower.current, v.elbow, v.wrist)
    elbowJ.current?.position.copy(v.elbow)
    cuff.current?.position.copy(v.wrist)
    if (hand.current) {
      hand.current.position.copy(v.hand)
      tmpDir.subVectors(v.hand, v.elbow).normalize()
      hand.current.quaternion.setFromUnitVectors(Y, tmpDir)
    }
  })

  return (
    <group>
      <mesh position={v.shoulder} material={mats.suit} castShadow>
        <sphereGeometry args={[0.122, 24, 16]} />
      </mesh>
      <mesh ref={upper} material={mats.suit} castShadow>
        <cylinderGeometry args={[0.105, 0.115, 1, 20]} />
      </mesh>
      <mesh ref={elbowJ} material={mats.suit}>
        <sphereGeometry args={[0.105, 20, 12]} />
      </mesh>
      <mesh ref={lower} material={mats.suit} castShadow>
        <cylinderGeometry args={[0.1, 0.105, 1, 20]} />
      </mesh>
      <mesh ref={cuff} material={mats.shirt}>
        <sphereGeometry args={[0.085, 16, 10]} />
      </mesh>
      <mesh ref={hand} material={mats.skin} scale={[0.82, 1.3, 0.62]} castShadow>
        <sphereGeometry args={[0.085, 20, 14]} />
      </mesh>
    </group>
  )
}

function Hair({ mat }: { mat: THREE.Material }) {
  const curls = useMemo(() => {
    const rnd = mulberry32(7)
    const out: { p: [number, number, number]; r: number }[] = []
    let guard = 0
    while (out.length < 46 && guard++ < 2000) {
      const theta = rnd() * Math.PI * 2
      const cosPhi = rnd()
      const sinPhi = Math.sqrt(1 - cosPhi * cosPhi)
      const front = Math.sin(theta) // +1 = facing camera
      if (cosPhi < 0.2) continue // nothing below the ears
      if (front > 0.35 && cosPhi < 0.62) continue // keep forehead and face clear
      const r = 0.262
      out.push({
        p: [Math.cos(theta) * sinPhi * r * 0.95, cosPhi * r * 1.12 + 0.02, front * sinPhi * r * 0.98],
        r: 0.05 + rnd() * 0.035,
      })
    }
    return out
  }, [])
  return (
    <group>
      <mesh material={mat} position={[0, 0.03, -0.015]} rotation={[-0.42, 0, 0]} scale={[0.97, 1.14, 1.0]}>
        <sphereGeometry args={[0.258, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {curls.map((c, i) => (
        <mesh key={i} material={mat} position={c.p}>
          <icosahedronGeometry args={[c.r, 1]} />
        </mesh>
      ))}
    </group>
  )
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  s.moveTo(-w / 2 + r, -h / 2)
  s.lineTo(w / 2 - r, -h / 2)
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
  s.lineTo(w / 2, h / 2 - r)
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
  s.lineTo(-w / 2 + r, h / 2)
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
  s.lineTo(-w / 2, -h / 2 + r)
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
  return s
}

/** Rectangular frames, like the ones in the portrait. */
function Glasses({ mat }: { mat: THREE.Material }) {
  const geo = useMemo(() => {
    const outer = roundedRect(0.125, 0.082, 0.018)
    const hole = roundedRect(0.103, 0.062, 0.012)
    outer.holes.push(hole)
    return new THREE.ExtrudeGeometry(outer, { depth: 0.012, bevelEnabled: false, curveSegments: 6 })
  }, [])
  const lens = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#b9c6ff', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1 }),
    [],
  )
  return (
    <group position={[0, 0.03, 0.238]}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.074, 0, 0]} rotation={[0, s * 0.18, 0]}>
          <mesh geometry={geo} material={mat} />
          <mesh material={lens} position={[0, 0, 0.004]}>
            <planeGeometry args={[0.105, 0.064]} />
          </mesh>
        </group>
      ))}
      <mesh material={mat} position={[0, 0.012, 0.006]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.006, 0.006, 0.03, 6]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={`t${s}`} material={mat} position={[s * 0.142, 0.02, -0.1]} rotation={[0, s * 0.1, 0]}>
          <boxGeometry args={[0.01, 0.012, 0.2]} />
        </mesh>
      ))}
    </group>
  )
}

function Placeholder({ pose }: { pose: MutableRefObject<AvatarPose> }) {
  const head = useRef<THREE.Group>(null)
  const chest = useRef<THREE.Group>(null)
  const mats = useMemo(
    () => ({
      suit: new THREE.MeshStandardMaterial({ color: C.suit, roughness: 0.78 }),
      trousers: new THREE.MeshStandardMaterial({ color: C.trousers, roughness: 0.8 }),
      shirt: new THREE.MeshStandardMaterial({ color: C.shirt, roughness: 0.65 }),
      tie: new THREE.MeshStandardMaterial({ color: C.tie, roughness: 0.45, side: THREE.DoubleSide }),
      skin: new THREE.MeshStandardMaterial({ color: C.skin, roughness: 0.62 }),
      hair: new THREE.MeshStandardMaterial({ color: C.hair, roughness: 0.9 }),
      beard: new THREE.MeshStandardMaterial({ color: '#3b2a22', roughness: 1, transparent: true, opacity: 0.32, side: THREE.DoubleSide }),
      frame: new THREE.MeshStandardMaterial({ color: C.frame, roughness: 0.3, metalness: 0.4 }),
      shoe: new THREE.MeshStandardMaterial({ color: C.shoe, roughness: 0.35 }),
    }),
    [],
  )

  const torso = useMemo(() => {
    const pts = [
      [0.0, 1.5],
      [0.34, 1.52],
      [0.37, 1.8],
      [0.38, 2.15],
      [0.42, 2.5],
      [0.46, 2.7],
      [0.38, 2.86],
      [0.16, 2.93],
      [0.0, 2.95],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 40)
  }, [])

  const shirtV = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.15, 2.9)
    s.lineTo(0.15, 2.9)
    s.lineTo(0, 2.36)
    s.closePath()
    return new THREE.ShapeGeometry(s)
  }, [])
  const tieShape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.032, 2.84)
    s.lineTo(0.032, 2.84)
    s.lineTo(0.048, 2.52)
    s.lineTo(0, 2.4)
    s.lineTo(-0.048, 2.52)
    s.closePath()
    return new THREE.ShapeGeometry(s)
  }, [])

  const legs = useMemo(() => {
    const out: { a: THREE.Vector3; b: THREE.Vector3; r: number }[] = []
    for (const s of [-1, 1]) {
      const hip = new THREE.Vector3(s * 0.18, 1.6, 0)
      const knee = new THREE.Vector3(s * 0.19, 0.88, 0.02)
      const ankle = new THREE.Vector3(s * 0.2, 0.12, 0)
      out.push({ a: hip, b: knee, r: 0.14 }, { a: knee, b: ankle, r: 0.115 })
    }
    return out
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (chest.current) chest.current.scale.y = 1 + Math.sin(t * 1.4) * 0.006
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, pose.current.headYaw, 0.06)
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, pose.current.headPitch + Math.sin(t * 0.7) * 0.02, 0.06)
    }
  })

  return (
    <group>
      {/* legs + shoes */}
      {legs.map((l, i) => (
        <Segment key={i} a={l.a} b={l.b} r={l.r} mat={mats.trousers} />
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} material={mats.shoe} position={[s * 0.2, 0.07, 0.07]} castShadow>
          <boxGeometry args={[0.2, 0.14, 0.4]} />
        </mesh>
      ))}

      <group ref={chest}>
        <mesh geometry={torso} material={mats.suit} scale={[1, 1, 0.62]} castShadow />
        <mesh geometry={shirtV} material={mats.shirt} position={[0, 0, 0.258]} />
        <mesh geometry={tieShape} material={mats.tie} position={[0, 0, 0.27]} />
        {/* lapels */}
        {[-1, 1].map((s) => (
          <mesh key={s} material={mats.suit} position={[s * 0.1, 2.62, 0.262]} rotation={[0, 0, s * -0.32]}>
            <boxGeometry args={[0.07, 0.5, 0.02]} />
          </mesh>
        ))}
      </group>

      <Limb side={-1} pose={pose} mats={mats} />
      <Limb side={1} pose={pose} mats={mats} />

      {/* neck + head */}
      <mesh material={mats.skin} position={[0, 2.98, 0]}>
        <cylinderGeometry args={[0.1, 0.11, 0.18, 20]} />
      </mesh>
      <group ref={head} position={[0, 3.2, 0.01]} scale={0.9}>
        <mesh material={mats.skin} scale={[0.9, 1.12, 0.96]} castShadow>
          <sphereGeometry args={[0.25, 40, 32]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} material={mats.skin} position={[s * 0.235, -0.01, -0.01]} scale={[0.5, 1, 0.8]}>
            <sphereGeometry args={[0.055, 12, 10]} />
          </mesh>
        ))}
        <mesh material={mats.skin} position={[0, -0.04, 0.24]} scale={[0.8, 1.2, 1]}>
          <sphereGeometry args={[0.04, 12, 10]} />
        </mesh>
        {/* moustache + light beard */}
        <mesh material={mats.hair} position={[0, -0.088, 0.218]} rotation={[0.25, 0, 0]} scale={[1.5, 0.22, 0.4]}>
          <sphereGeometry args={[0.05, 16, 8]} />
        </mesh>
        <mesh material={mats.beard} position={[0, -0.15, 0.05]} scale={[0.86, 0.62, 0.86]}>
          <sphereGeometry args={[0.235, 32, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.32]} />
        </mesh>
        <Hair mat={mats.hair} />
        <Glasses mat={mats.frame} />
      </group>
    </group>
  )
}

function Segment({ a, b, r, mat }: { a: THREE.Vector3; b: THREE.Vector3; r: number; mat: THREE.Material }) {
  const ref = useRef<THREE.Mesh>(null)
  useLayoutEffect(() => {
    if (ref.current) placeSegment(ref.current, a, b)
  }, [a, b])
  return (
    <>
      <mesh ref={ref} material={mat} castShadow>
        <cylinderGeometry args={[r * 0.92, r, 1, 20]} />
      </mesh>
      <mesh material={mat} position={a}>
        <sphereGeometry args={[r, 16, 12]} />
      </mesh>
    </>
  )
}


export function Avatar({ pose, ...props }: { pose: MutableRefObject<AvatarPose> } & ThreeElements['group']) {
  return (
    <group {...props}>
      {personal.avatarModel ? (
        <ModelBoundary fallback={<Placeholder pose={pose} />}>
          <Suspense fallback={null}>
            <RiggedAvatar url={personal.avatarModel} pose={pose} />
          </Suspense>
        </ModelBoundary>
      ) : (
        <Placeholder pose={pose} />
      )}
    </group>
  )
}

/** If the GLB fails to load, show the code-drawn placeholder instead of breaking the scene. */
class ModelBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err: unknown) {
    console.warn('Character model failed to load, using placeholder.', err)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

// start downloading the character as soon as any 3D chunk loads
if (personal.avatarModel && !personal.avatarModel.startsWith('data:')) useGLTF.preload(personal.avatarModel, false, true)
