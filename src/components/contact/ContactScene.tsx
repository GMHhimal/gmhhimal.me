import { useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { skills } from '@/data/skills'
import { Avatar, makePose } from '@/components/three/Avatar'
import { coinGeometry, coinMaterials } from '@/components/three/coins'
import { Studio } from '@/components/three/Studio'
import { coinPlans, orbitPosition } from '@/components/skills-bowl/bowlMath'
import { range } from '@/lib/motion'

/** The character waves; the orbiting skills shrink away as you reach the end of the page. */
export function ContactScene({ progress, reduced }: { progress: MutableRefObject<number>; reduced: boolean }) {
  const pose = useRef(makePose())
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const geo = coinGeometry()
  const mats = useMemo(() => skills.map((s) => coinMaterials(s)), [])
  const Y = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const t = reduced ? 0 : state.clock.elapsedTime
    const p = progress.current
    // left arm relaxed at the side, right hand raised beside the head, waving palm-forward
    pose.current.left.set(-0.44, 1.14, 0.1)
    pose.current.right.set(0.8, 2.15 + Math.sin(t * 7) * 0.03, 0.25)
    pose.current.leftHandDir?.set(0.05, -1, 0.15).normalize()
    pose.current.rightHandDir?.set(0.1 + Math.sin(t * 7) * 0.45, 1, 0.15).normalize()
    if (!pose.current.leftPalm) pose.current.leftPalm = new THREE.Vector3()
    if (!pose.current.rightPalm) pose.current.rightPalm = new THREE.Vector3()
    pose.current.leftPalm.set(0, 1.14, 0.1)
    pose.current.rightPalm.set(0.8, 2.15, 3)
    pose.current.curl = 0.1
    pose.current.headYaw = state.pointer.x * 0.4
    pose.current.headPitch = -state.pointer.y * 0.15
    pose.current.lean = 0
    pose.current.still = reduced
    state.camera.position.set(0, 2.3, 9.2)
    state.camera.lookAt(0, 1.85, 0)
    coinPlans.forEach((plan, i) => {
      const m = refs.current[i]
      if (!m) return
      // later coins vanish first
      const fade = 1 - range(p, 0.05 + (i / coinPlans.length) * 0.35, 0.2 + (i / coinPlans.length) * 0.35)
      m.visible = fade > 0.01
      orbitPosition(plan, t * 0.8, m.position)
      m.scale.setScalar(fade * (plan.ring === 2 ? 1.4 : 1.15))
      tmp.subVectors(state.camera.position, m.position).normalize()
      m.quaternion.setFromUnitVectors(Y, tmp)
    })
  })

  return (
    <>
      <Studio shadows={false} envResolution={128} />
      <Avatar pose={pose} />
      {skills.map((s, i) => (
        <mesh
          key={s.name}
          ref={(el) => {
            refs.current[i] = el
          }}
          geometry={geo}
          material={mats[i]}
        />
      ))}
      <ContactShadows position={[0, 0.001, 0]} scale={8} blur={2.6} far={3} opacity={0.3} resolution={256} color="#0b2a18" />
    </>
  )
}
