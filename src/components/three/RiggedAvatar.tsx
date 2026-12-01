import { useMemo, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { GLTFLoader } from 'three-stdlib'
import { suspend } from 'suspend-react'
import { SkeletonUtils } from 'three-stdlib'
import type { AvatarPose } from './Avatar'

/**
 * Loads a Mixamo-rigged GLB (meshopt or plain) and makes it behave like the placeholder:
 *  - scaled to TARGET_HEIGHT, feet on y = 0, centred
 *  - arms follow pose.left / pose.right through two-bone IK on the real bones
 *  - head turns with pose.headYaw / headPitch
 *  - any un-skinned meshes (glasses, hats) are re-parented to the head bone so they follow it
 *
 * Works with bone names like "mixamorig:LeftArm", "mixamorig_LeftArm_011", "LeftArm".
 */
export const TARGET_HEIGHT = 3.6

const findBone = (root: THREE.Object3D, part: string) => {
  // exactly <prefix><part> optionally followed by one numeric suffix (excludes helper bones like ..._011_0)
  const re = new RegExp(`(^|[^A-Za-z])${part}(_\\d+)?$`)
  let hit: THREE.Bone | null = null
  root.traverse((o) => {
    if (!hit && (o as THREE.Bone).isBone && re.test(o.name)) hit = o as THREE.Bone
  })
  return hit as THREE.Bone | null
}

interface Chain {
  upper: THREE.Bone
  fore: THREE.Bone
  hand: THREE.Bone
  finger: THREE.Bone | null
  fingerRest: THREE.Quaternion | null
  /** palm normal in the hand bone's local space (palms face down in a T-pose) */
  palmLocal: THREE.Vector3
  rest: THREE.Quaternion[]
  a: number
  b: number
  side: 1 | -1 // +1 = on the +x side of the model
}

const v1 = new THREE.Vector3()
const v2 = new THREE.Vector3()
const v3 = new THREE.Vector3()
const S = new THREE.Vector3()
const E = new THREE.Vector3()
const H = new THREE.Vector3()
const T = new THREE.Vector3()
const pole = new THREE.Vector3()
const qa = new THREE.Quaternion()
const qb = new THREE.Quaternion()
const qc = new THREE.Quaternion()

/** Rotate `bone` (in world space) so the direction from `from` to `toOld` becomes `from` → `toNew`. */
function aim(bone: THREE.Bone, from: THREE.Vector3, toOld: THREE.Vector3, toNew: THREE.Vector3) {
  v1.subVectors(toOld, from).normalize()
  v2.subVectors(toNew, from).normalize()
  qa.setFromUnitVectors(v1, v2)
  bone.getWorldQuaternion(qb)
  qb.premultiply(qa) // new world rotation
  bone.parent!.getWorldQuaternion(qc).invert()
  bone.quaternion.copy(qc.multiply(qb))
  bone.updateWorldMatrix(false, true)
}

const M = new THREE.Vector3()
const D = new THREE.Vector3()
const F = new THREE.Vector3()
const P = new THREE.Vector3()
const W = new THREE.Vector3()
const qt = new THREE.Quaternion()

/** Rotate a bone about a world-space axis through its own origin. */
function spinWorld(bone: THREE.Bone, axis: THREE.Vector3, angle: number) {
  qt.setFromAxisAngle(axis, angle)
  bone.getWorldQuaternion(qb)
  qb.premultiply(qt)
  bone.parent!.getWorldQuaternion(qc).invert()
  bone.quaternion.copy(qc.multiply(qb))
  bone.updateWorldMatrix(false, true)
}

/** Signed angle that turns the palm (about the finger axis) to face `palmTargetWorld`. */
function palmTwist(c: Chain, palmTargetWorld: THREE.Vector3) {
  c.hand.getWorldPosition(H)
  ;(c.finger ?? c.hand).getWorldPosition(M)
  F.subVectors(M, H)
  if (F.lengthSq() < 1e-8) return 0
  F.normalize()
  c.hand.getWorldQuaternion(qb)
  P.copy(c.palmLocal).applyQuaternion(qb) // current palm normal
  P.addScaledVector(F, -P.dot(F)).normalize()
  W.subVectors(palmTargetWorld, H) // desired palm normal
  W.addScaledVector(F, -W.dot(F))
  if (W.lengthSq() < 1e-8) return 0
  W.normalize()
  return Math.atan2(v1.crossVectors(P, W).dot(F), P.dot(W))
}

function solveChain(
  c: Chain,
  targetWorld: THREE.Vector3,
  handDirWorld: THREE.Vector3 | null,
  palmTargetWorld: THREE.Vector3 | null,
  curl: number,
) {
  c.upper.quaternion.copy(c.rest[0])
  c.fore.quaternion.copy(c.rest[1])
  c.hand.quaternion.copy(c.rest[2])
  if (c.finger && c.fingerRest) c.finger.quaternion.copy(c.fingerRest)
  c.upper.updateWorldMatrix(true, true)
  c.upper.getWorldPosition(S)
  c.fore.getWorldPosition(E)
  c.hand.getWorldPosition(H)

  // elbows bend down, back and slightly outwards
  pole.set(c.side * 0.5, -0.7, -0.6).normalize()
  T.subVectors(targetWorld, S)
  let d = T.length()
  d = THREE.MathUtils.clamp(d, Math.abs(c.a - c.b) + 0.01, c.a + c.b - 0.002)
  T.normalize()
  const cosA = (c.a * c.a + d * d - c.b * c.b) / (2 * c.a * d)
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA))
  v3.copy(pole).addScaledVector(T, -pole.dot(T)).normalize()
  const elbow = v3.clone().multiplyScalar(c.a * sinA).addScaledVector(T, c.a * cosA).add(S)
  const hand = T.clone().multiplyScalar(d).add(S)

  aim(c.upper, S, E, elbow)
  c.fore.getWorldPosition(E)
  c.hand.getWorldPosition(H)
  aim(c.fore, E, H, hand)
  if (c.finger && handDirWorld && handDirWorld.lengthSq() > 0.001) {
    c.hand.getWorldPosition(H)
    c.finger.getWorldPosition(M)
    D.copy(H).add(handDirWorld)
    aim(c.hand, H, M, D)
  }

  // turn the palm toward its target; the forearm takes half the twist so the wrist doesn't pinch
  if (palmTargetWorld) {
    const twist = palmTwist(c, palmTargetWorld)
    if (Math.abs(twist) > 1e-3) {
      c.fore.getWorldPosition(E)
      c.hand.getWorldPosition(H)
      spinWorld(c.fore, v2.subVectors(H, E).normalize(), twist * 0.5)
      const rest = palmTwist(c, palmTargetWorld)
      c.hand.getWorldPosition(H)
      ;(c.finger ?? c.hand).getWorldPosition(M)
      spinWorld(c.hand, v2.subVectors(M, H).normalize(), rest)
    }
  }

  // curl the fingers toward the palm
  if (c.finger && curl > 0.001) {
    c.hand.getWorldPosition(H)
    c.finger.getWorldPosition(M)
    F.subVectors(M, H).normalize()
    c.hand.getWorldQuaternion(qb)
    P.copy(c.palmLocal).applyQuaternion(qb)
    spinWorld(c.finger, v1.crossVectors(F, P).normalize(), curl * 0.9)
  }
}

/** Embedded (data:) models are decoded in memory, so they never need a network request. */
function useEmbeddedGLTF(url: string) {
  return suspend(async () => {
    const b64 = url.slice(url.indexOf(',') + 1)
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
    const loader = new GLTFLoader()
    // embedded copies are quantized only (no meshopt), so no WebAssembly decoder is needed
    return loader.parseAsync(bin.buffer, '')
  }, ['embedded-gltf', url.length, url.slice(-64)])
}

function useCharacter(url: string) {
  const embedded = url.startsWith('data:')
  // hooks are called unconditionally per branch; `embedded` never changes for a given url
  return embedded ? useEmbeddedGLTF(url) : useGLTF(url, false, true)
}

export function RiggedAvatar({ url, pose }: { url: string; pose: MutableRefObject<AvatarPose> }) {
  const gltf = useCharacter(url)

  const rig = useMemo(() => {
    const root = SkeletonUtils.clone(gltf.scene) as THREE.Object3D
    const holder = new THREE.Group()
    holder.add(root)
    root.updateMatrixWorld(true)

    // normalise size and ground it
    const box = new THREE.Box3().setFromObject(root, true)
    const h = box.max.y - box.min.y
    const s = TARGET_HEIGHT / h
    root.scale.multiplyScalar(s)
    root.updateMatrixWorld(true)
    box.setFromObject(root, true)
    const c = box.getCenter(new THREE.Vector3())
    root.position.x -= c.x
    root.position.z -= c.z
    root.position.y -= box.min.y
    root.updateMatrixWorld(true)

    root.traverse((o) => {
      const m = o as THREE.Mesh
      if (m.isMesh) {
        m.castShadow = true
        m.frustumCulled = false // skinned bounds don't follow IK
      }
    })

    const head = findBone(root, 'Head')
    // glasses and other props: follow the head
    if (head) {
      const props: THREE.Object3D[] = []
      root.traverse((o) => {
        if ((o as THREE.Mesh).isMesh && !(o as THREE.SkinnedMesh).isSkinnedMesh) props.push(o)
      })
      props.forEach((p) => head.attach(p))
    }

    const chains: Chain[] = []
    for (const sideName of ['Left', 'Right']) {
      const fore = findBone(root, `${sideName}ForeArm`)
      const hand = findBone(root, `${sideName}Hand`)
      const upper = fore?.parent as THREE.Bone | undefined
      if (!fore || !hand || !upper) continue
      const finger = findBone(root, `${sideName}HandMiddle1`)
      const pu = upper.getWorldPosition(new THREE.Vector3())
      const pf = fore.getWorldPosition(new THREE.Vector3())
      const ph = hand.getWorldPosition(new THREE.Vector3())
      chains.push({
        upper,
        fore,
        hand,
        finger,
        fingerRest: finger ? finger.quaternion.clone() : null,
        // palms face down in the rest T-pose: express world -Y in the hand's local frame
        palmLocal: new THREE.Vector3(0, -1, 0).applyQuaternion(hand.getWorldQuaternion(new THREE.Quaternion()).invert()),
        rest: [upper.quaternion.clone(), fore.quaternion.clone(), hand.quaternion.clone()],
        a: pu.distanceTo(pf),
        b: pf.distanceTo(ph),
        side: pu.x >= 0 ? 1 : -1,
      })
    }
    // spine + neck for idle motion (breathing, weight shift, leaning)
    const spineBones = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck']
      .map((n) => findBone(root, n))
      .filter((b): b is THREE.Bone => !!b)
      .map((bone) => ({ bone, rest: bone.quaternion.clone(), name: bone.name }))
    return { holder, head, headRest: head?.quaternion.clone(), chains, spineBones }
  }, [gltf.scene])

  const look = useMemo(() => new THREE.Quaternion(), [])
  const euler = useMemo(() => new THREE.Euler(), [])
  const yaw = useMemo(() => ({ y: 0, x: 0 }), [])

  const idleQ = useMemo(() => new THREE.Quaternion(), [])
  const idleE = useMemo(() => new THREE.Euler(), [])
  const lean = useMemo(() => ({ v: 0 }), [])

  useFrame((state) => {
    const parent = rig.holder.parent
    if (!parent) return
    const t = pose.current.still ? 0 : state.clock.elapsedTime
    lean.v += ((pose.current.lean ?? 0) - lean.v) * 0.06

    // 1 — idle body: breathing, a slow weight shift and an optional forward lean
    const breathe = Math.sin(t * 1.5)
    const sway = Math.sin(t * 0.55)
    for (const { bone, rest, name } of rig.spineBones) {
      if (/Hips/.test(name)) idleE.set(0, sway * 0.03, sway * 0.012)
      else if (/Spine2/.test(name)) idleE.set(breathe * 0.014 + lean.v * 0.4, 0, -sway * 0.01)
      else if (/Spine1/.test(name)) idleE.set(breathe * 0.008 + lean.v * 0.35, 0, -sway * 0.012)
      else if (/Spine/.test(name)) idleE.set(lean.v * 0.25, -sway * 0.02, -sway * 0.006)
      else idleE.set(-lean.v * 0.3 + breathe * 0.006, 0, 0) // neck counters the lean so the head stays up
      idleQ.setFromEuler(idleE)
      bone.quaternion.copy(rest).multiply(idleQ)
    }
    rig.holder.updateMatrixWorld(true)

    // 2 — arms reach their targets through IK on top of the body motion
    for (const c of rig.chains) {
      // pose.left is the arm on the -x side, pose.right on the +x side (same as the placeholder)
      const target = c.side === -1 ? pose.current.left : pose.current.right
      const tw = parent.localToWorld(T.copy(target)).clone()
      const dirLocal = c.side === -1 ? pose.current.leftHandDir : pose.current.rightHandDir
      const dirWorld = dirLocal ? dirLocal.clone().transformDirection(parent.matrixWorld) : null
      const palmLocalTarget = c.side === -1 ? pose.current.leftPalm : pose.current.rightPalm
      const palmWorld = palmLocalTarget ? parent.localToWorld(palmLocalTarget.clone()) : null
      solveChain(c, tw, dirWorld, palmWorld, pose.current.curl ?? 0)
    }
    if (rig.head && rig.headRest) {
      // 3 — head follows the cursor, with a little life of its own
      yaw.y += (pose.current.headYaw + Math.sin(t * 0.37) * 0.06 - yaw.y) * 0.08
      yaw.x += (pose.current.headPitch + Math.sin(t * 0.53 + 1) * 0.025 - yaw.x) * 0.08
      euler.set(yaw.x * 0.6, yaw.y, Math.sin(t * 0.29) * 0.03)
      look.setFromEuler(euler)
      rig.head.quaternion.copy(rig.headRest).multiply(look)
    }
  })

  return <primitive object={rig.holder} />
}
