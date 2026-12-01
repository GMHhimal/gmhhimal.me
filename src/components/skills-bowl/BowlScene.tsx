import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { skills } from '@/data/skills'
import { Avatar, makePose } from '@/components/three/Avatar'
import { coinGeometry, coinMaterials, mulberry32 } from '@/components/three/coins'
import { Studio } from '@/components/three/Studio'
import { easeInOut, easeOut, lerp, range } from '@/lib/motion'
import {
  BOWL_BOTTOM_ANGLE,
  BOWL_CENTER,
  BOWL_OPEN_ANGLE,
  BOWL_R,
  COIN_SCALE_IN_BOWL,
  PHASE,
  cameraAt,
  coinPlans,
  dropCurve,
  handTargets,
  orbitPosition,
} from './bowlMath'

interface Props {
  progress: MutableRefObject<number>
  mobile: boolean
  reduced: boolean
}

const CLIP_TOP = BOWL_CENTER.y + BOWL_R + 0.05
const CLIP_BOTTOM = BOWL_CENTER.y + Math.sin(BOWL_BOTTOM_ANGLE) * BOWL_R - 0.05

export function BowlScene({ progress, mobile, reduced }: Props) {
  const smooth = useRef(0)
  const pose = useRef(makePose())
  const { gl, camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  const camPos = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    gl.localClippingEnabled = true
  }, [gl])

  useFrame((state, dt) => {
    // a little inertia on top of Lenis so heavy objects feel heavy
    smooth.current += (progress.current - smooth.current) * Math.min(1, dt * (reduced ? 20 : 5))
    const p = smooth.current
    cameraAt(p, mobile, camPos, look)
    camera.position.copy(camPos)
    camera.lookAt(look)
    if (import.meta.env.DEV) {
      // dev-only: ?bowlcam=side|front|low to inspect the hands
      const cam = new URLSearchParams(location.search).get('bowlcam')
      if (cam) {
        const at = BOWL_CENTER
        const pos = { side: [2.6, at.y + 0.3, at.z], front: [0, at.y + 0.4, at.z + 2.4], low: [0.9, at.y - 0.6, at.z + 1.8] }[cam]
        if (pos) {
          camera.position.set(pos[0], pos[1], pos[2])
          camera.lookAt(at.x, at.y - 0.05, at.z - 0.15)
        }
      }
    }
    if (!pose.current.leftPalm) pose.current.leftPalm = new THREE.Vector3()
    if (!pose.current.rightPalm) pose.current.rightPalm = new THREE.Vector3()
    handTargets(p, pose.current.left, pose.current.right, pose.current.leftHandDir, pose.current.rightHandDir, pose.current.leftPalm, pose.current.rightPalm)
    // fingers curl up around the glass while holding, relax as the arms open
    pose.current.curl = 0.55 * (1 - range(p, PHASE.arms[0], PHASE.arms[1])) + 0.15
    pose.current.headYaw = state.pointer.x * 0.35
    pose.current.headPitch = -state.pointer.y * 0.12 + (p < PHASE.dropEnd ? 0.22 : 0.05)
    // lean in to watch the skills land, straighten up as they fly out
    pose.current.lean = p < PHASE.levitate[0] ? 0.05 : p < PHASE.arms[0] ? 0.02 : -0.04
    pose.current.still = reduced
  })

  return (
    <>
      <Studio shadows={false} envResolution={mobile ? 128 : 256} />
      <Avatar pose={pose} />
      <GlassBowl smooth={smooth} mobile={mobile} />
      <DissolveParticles smooth={smooth} count={mobile ? 700 : 1600} />
      <Coins smooth={smooth} reduced={reduced} />
      {mobile ? (
        <mesh rotation-x={-Math.PI / 2} position-y={0.002}>
          <circleGeometry args={[1.2, 48]} />
          <meshBasicMaterial color="#07110b" transparent opacity={0.07} />
        </mesh>
      ) : (
        <ContactShadows position={[0, 0.001, 0]} scale={9} blur={2.6} far={3.5} opacity={0.32} resolution={512} color="#0b2a18" />
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */

function GlassBowl({ smooth, mobile }: { smooth: MutableRefObject<number>; mobile: boolean }) {
  const mat = useRef<THREE.MeshPhysicalMaterial>(null)
  const light = useRef<THREE.PointLight>(null)
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), CLIP_TOP), [])

  const geometry = useMemo(() => {
    const t = 0.03
    const pts: THREE.Vector2[] = []
    const steps = 48
    pts.push(new THREE.Vector2(0, Math.sin(BOWL_BOTTOM_ANGLE) * BOWL_R))
    for (let i = 0; i <= steps; i++) {
      const a = lerp(BOWL_BOTTOM_ANGLE, BOWL_OPEN_ANGLE, i / steps)
      pts.push(new THREE.Vector2(Math.cos(a) * BOWL_R, Math.sin(a) * BOWL_R))
    }
    // rounded lip
    const lipA = BOWL_OPEN_ANGLE
    pts.push(new THREE.Vector2(Math.cos(lipA) * (BOWL_R - t / 2), Math.sin(lipA) * BOWL_R + t * 0.6))
    for (let i = steps; i >= 0; i--) {
      const a = lerp(BOWL_BOTTOM_ANGLE + 0.03, BOWL_OPEN_ANGLE, i / steps)
      pts.push(new THREE.Vector2(Math.cos(a) * (BOWL_R - t), Math.sin(a) * (BOWL_R - t) + (i === 0 ? 0.05 : 0)))
    }
    pts.push(new THREE.Vector2(0, Math.sin(BOWL_BOTTOM_ANGLE) * BOWL_R + 0.06))
    const g = new THREE.LatheGeometry(pts, 96)
    g.computeVertexNormals()
    return g
  }, [])

  useFrame(() => {
    const p = smooth.current
    const glow = range(p, PHASE.levitate[0], PHASE.levitate[1]) * (1 - range(p, PHASE.dissolve[1] - 0.02, PHASE.dissolve[1] + 0.04))
    const d = easeInOut(range(p, PHASE.dissolve[0], PHASE.dissolve[1]))
    plane.constant = lerp(CLIP_TOP, CLIP_BOTTOM, d)
    if (mat.current) {
      mat.current.emissiveIntensity = glow * 0.07
      mat.current.visible = d < 0.999
    }
    if (light.current) light.current.intensity = glow * 3
  })

  return (
    <group position={BOWL_CENTER}>
      <mesh geometry={geometry} renderOrder={2}>
        {mobile ? (
          <meshPhysicalMaterial
            ref={mat}
            color="#f4fff8"
            transparent
            opacity={0.28}
            roughness={0.04}
            metalness={0}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={1.6}
            emissive="#19C463"
            emissiveIntensity={0}
            clippingPlanes={[plane]}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        ) : (
          <meshPhysicalMaterial
            ref={mat}
            color="#ffffff"
            transmission={1}
            thickness={0.12}
            roughness={0.0}
            ior={1.22}
            metalness={0}
            clearcoat={1}
            clearcoatRoughness={0.04}
            attenuationColor="#dff8e9"
            attenuationDistance={4}
            specularIntensity={1}
            envMapIntensity={1.4}
            emissive="#19C463"
            emissiveIntensity={0}
            clippingPlanes={[plane]}
            clipShadows
          />
        )}
      </mesh>
      <pointLight ref={light} color="#19C463" intensity={0} distance={3} position={[0, -0.1, 0]} />
    </group>
  )
}

/* ------------------------------------------------------------------ */

const particleVert = /* glsl */ `
  uniform float uClip;
  uniform float uFade;
  uniform float uSize;
  uniform float uTime;
  attribute vec3 aDir;
  attribute float aRand;
  varying float vAlpha;
  void main() {
    float released = step(uClip, position.y);
    float age = clamp((position.y - uClip) / 0.9, 0.0, 1.0);
    vec3 p = position;
    p += aDir * age * (0.35 + aRand * 0.9);
    p.y += age * age * (0.6 + aRand * 0.6);
    p.x += sin(uTime * 1.3 + aRand * 20.0) * 0.04 * age;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.5 + aRand) / -mv.z;
    vAlpha = released * (1.0 - age) * smoothstep(0.0, 0.04, age + 0.02) * uFade;
  }
`
const particleFrag = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vAlpha;
    if (a < 0.01) discard;
    vec3 col = mix(vec3(0.098, 0.769, 0.388), vec3(1.0), smoothstep(0.25, 0.0, d) * 0.7);
    gl_FragColor = vec4(col, a);
  }
`

function DissolveParticles({ smooth, count }: { smooth: MutableRefObject<number>; count: number }) {
  const geo = useMemo(() => {
    const rnd = mulberry32(3)
    const pos = new Float32Array(count * 3)
    const dir = new Float32Array(count * 3)
    const rr = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // bias samples toward the upper half where the dissolve starts
      const a = lerp(BOWL_BOTTOM_ANGLE, BOWL_OPEN_ANGLE, Math.pow(rnd(), 0.7))
      const th = rnd() * Math.PI * 2
      const x = Math.cos(a) * Math.cos(th) * BOWL_R
      const z = Math.cos(a) * Math.sin(th) * BOWL_R
      const y = Math.sin(a) * BOWL_R
      pos.set([x + BOWL_CENTER.x, y + BOWL_CENTER.y, z + BOWL_CENTER.z], i * 3)
      const n = new THREE.Vector3(x, y * 0.4 + 0.3, z).normalize()
      dir.set([n.x, n.y, n.z], i * 3)
      rr[i] = rnd()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aDir', new THREE.BufferAttribute(dir, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(rr, 1))
    return g
  }, [count])

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: particleVert,
        fragmentShader: particleFrag,
        transparent: true,
        depthWrite: false,
        uniforms: { uClip: { value: CLIP_TOP }, uFade: { value: 1 }, uSize: { value: 60 }, uTime: { value: 0 } },
      }),
    [],
  )

  useFrame((state) => {
    const p = smooth.current
    const d = easeInOut(range(p, PHASE.dissolve[0], PHASE.dissolve[1]))
    material.uniforms.uClip.value = lerp(CLIP_TOP, CLIP_BOTTOM, d)
    material.uniforms.uFade.value = d > 0 ? 1 - range(p, PHASE.dissolve[1], PHASE.dissolve[1] + 0.06) : 0
    material.uniforms.uTime.value = state.clock.elapsedTime
    material.uniforms.uSize.value = 26 * state.viewport.dpr
  })

  return <points geometry={geo} material={material} frustumCulled={false} renderOrder={3} />
}

/* ------------------------------------------------------------------ */

const Y = new THREE.Vector3(0, 1, 0)

function Coins({ smooth, reduced }: { smooth: MutableRefObject<number>; reduced: boolean }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const geo = coinGeometry()
  const mats = useMemo(() => skills.map((s) => coinMaterials(s)), [])
  const tmp = useMemo(
    () => ({
      bowl: new THREE.Vector3(),
      orbit: new THREE.Vector3(),
      ctrl: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      qSpin: new THREE.Quaternion(),
      qFace: new THREE.Quaternion(),
      qWob: new THREE.Quaternion(),
      e: new THREE.Euler(),
      dir: new THREE.Vector3(),
    }),
    [],
  )

  useFrame((state) => {
    const p = smooth.current
    const time = reduced ? 0 : state.clock.elapsedTime
    const lev = range(p, PHASE.levitate[0], PHASE.levitate[1])
    for (const plan of coinPlans) {
      const m = refs.current[plan.index]
      if (!m) continue
      const td = range(p, plan.start, plan.end)
      if (td <= 0) {
        m.visible = false
        continue
      }
      m.visible = true

      // 1 — falling into the bowl
      const { fall, bounce, settle } = dropCurve(td)
      const xz = easeOut(Math.min(1, td / 0.6))
      tmp.bowl.set(
        lerp(plan.from.x, plan.rest.x, xz),
        lerp(plan.from.y, plan.rest.y, fall) + bounce,
        lerp(plan.from.z, plan.rest.z, xz),
      )
      const spinLeft = 1 - easeOut(Math.min(1, fall * 0.7 + settle * 0.3))
      tmp.e.set(plan.spin.x * spinLeft, plan.spin.y * spinLeft, plan.spin.z * spinLeft)
      tmp.qSpin.setFromEuler(tmp.e)
      tmp.q.copy(plan.restQ).multiply(tmp.qSpin)

      // 2 — levitating once the bowl is full
      if (lev > 0) {
        tmp.bowl.y += lev * (0.1 + 0.05 * Math.sin(time * 1.7 + plan.index))
        tmp.e.set(Math.sin(time + plan.index) * 0.15 * lev, 0, Math.cos(time * 0.8 + plan.index) * 0.15 * lev)
        tmp.qWob.setFromEuler(tmp.e)
        tmp.q.multiply(tmp.qWob)
      }

      // 3 — escaping into orbit
      const e = easeInOut(range(p, PHASE.escape[0] + plan.index * 0.0016, PHASE.escape[1]))
      if (e > 0) {
        orbitPosition(plan, time, tmp.orbit)
        tmp.ctrl.set(
          BOWL_CENTER.x + (plan.rest.x - BOWL_CENTER.x) * 1.4,
          BOWL_CENTER.y + 1.5 + (plan.index % 5) * 0.12,
          BOWL_CENTER.z + (plan.rest.z - BOWL_CENTER.z) * 1.4,
        )
        const u = 1 - e
        m.position.set(
          u * u * tmp.bowl.x + 2 * u * e * tmp.ctrl.x + e * e * tmp.orbit.x,
          u * u * tmp.bowl.y + 2 * u * e * tmp.ctrl.y + e * e * tmp.orbit.y,
          u * u * tmp.bowl.z + 2 * u * e * tmp.ctrl.z + e * e * tmp.orbit.z,
        )
        tmp.dir.subVectors(state.camera.position, m.position).normalize()
        tmp.qFace.setFromUnitVectors(Y, tmp.dir)
        tmp.e.set(Math.sin(time * 0.9 + plan.index) * 0.35, 0, Math.cos(time * 0.7 + plan.index) * 0.25)
        tmp.qWob.setFromEuler(tmp.e)
        tmp.qFace.multiply(tmp.qWob)
        m.quaternion.copy(tmp.q).slerp(tmp.qFace, e)
        const s = lerp(COIN_SCALE_IN_BOWL, 1 + (plan.ring === 2 ? 0.55 : plan.ring === 1 ? 0.35 : 0.15), e)
        m.scale.setScalar(s)
      } else {
        m.position.copy(tmp.bowl)
        m.quaternion.copy(tmp.q)
        m.scale.setScalar(COIN_SCALE_IN_BOWL)
      }
    }
  })

  return (
    <group>
      {skills.map((s, i) => (
        <mesh
          key={s.name}
          ref={(el) => {
            refs.current[i] = el
          }}
          geometry={geo}
          material={mats[i]}
          visible={false}
        />
      ))}
    </group>
  )
}
