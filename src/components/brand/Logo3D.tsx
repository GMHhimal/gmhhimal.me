import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useInView, useReducedMotion } from '@/lib/hooks'
import { LOGO_H, LOGO_POLYS, LOGO_W } from './logo'

/** Glossy extruded HH logo in WebGL. `spinRef` (0–1) can drive an extra scroll-linked turn. */
function LogoMesh({ spinRef, reduced }: { spinRef?: React.MutableRefObject<number>; reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(() => {
    const shapes = LOGO_POLYS.map((poly) => {
      const s = new THREE.Shape()
      poly.forEach(([x, y], i) => {
        // flip y so the logo is upright in 3D
        const px = x - LOGO_W / 2
        const py = LOGO_H / 2 - y
        if (i === 0) s.moveTo(px, py)
        else s.lineTo(px, py)
      })
      s.closePath()
      return s
    })
    const g = new THREE.ExtrudeGeometry(shapes, {
      depth: 110,
      bevelEnabled: true,
      bevelThickness: 18,
      bevelSize: 12,
      bevelSegments: 5,
      curveSegments: 1,
    })
    g.center()
    g.scale(2 / LOGO_H, 2 / LOGO_H, 2 / LOGO_H)
    g.computeVertexNormals()
    return g
  }, [])

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const t = reduced ? 0 : state.clock.elapsedTime
    const spin = spinRef ? spinRef.current : 0
    const targetY = Math.sin(t * 0.6) * 0.45 + state.pointer.x * 0.5 + spin * Math.PI * 2
    const targetX = -state.pointer.y * 0.3 + Math.sin(t * 0.8) * 0.06
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, dt * 3)
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, dt * 3)
    g.position.y = Math.sin(t * 1.1) * 0.06
  })

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color="#19C463" metalness={0.15} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.3} />
      </mesh>
    </group>
  )
}

export default function Logo3D({ className = '', spinRef }: { className?: string; spinRef?: React.MutableRefObject<number> }) {
  const [ref, inView] = useInView<HTMLDivElement>('100px')
  const reduced = useReducedMotion()
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <Canvas dpr={[1, 2]} camera={{ fov: 30, position: [0, 0, 5.2] }} gl={{ alpha: true, antialias: true }} frameloop={inView ? 'always' : 'never'}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 3, 4]} intensity={1.4} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={3} position={[0, 4, 3]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
          <Lightformer form="rect" intensity={2} position={[-4, 1, 3]} rotation-y={Math.PI / 2} scale={[3, 5, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#c9ffe0" position={[4, 0, 2]} rotation-y={-Math.PI / 2} scale={[2, 5, 1]} />
          <Lightformer form="ring" intensity={1} position={[0, 0, 6]} scale={2} />
        </Environment>
        <LogoMesh spinRef={spinRef} reduced={reduced} />
      </Canvas>
    </div>
  )
}
