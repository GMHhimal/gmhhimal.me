import { Environment, Lightformer } from '@react-three/drei'

/** Soft white studio: no HDR downloads, reflections come from procedural light panels. */
export function Studio({ shadows = true, envResolution = 256 }: { shadows?: boolean; envResolution?: number }) {
  return (
    <>
      <color attach="background" args={['#ffffff']} />
      <hemisphereLight args={['#ffffff', '#dfe9e3', 0.9]} />
      <directionalLight
        position={[3.5, 7, 5]}
        intensity={1.6}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={5}
        shadow-camera-bottom={-1}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4, 3, 2]} intensity={0.5} color="#eafff2" />
      <Environment resolution={envResolution} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" color="#19C463" intensity={2.6} position={[6, 1.5, 1]} rotation-y={-Math.PI / 2} scale={[2, 6, 1]} />
        <Lightformer form="ring" intensity={1.2} position={[0, 2, 6]} scale={3} />
        <Lightformer form="rect" intensity={0.8} position={[0, -3, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#f2f7f4" />
      </Environment>
    </>
  )
}
