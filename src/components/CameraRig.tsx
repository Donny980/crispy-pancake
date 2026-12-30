import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { ElementRef } from 'react'
import type { Vector3 } from 'three'

type ControlsRef = ElementRef<typeof OrbitControls>

type CameraRigProps = {
  focus: {
    position: [number, number, number]
    target: [number, number, number]
  }
}

export default function CameraRig({ focus }: CameraRigProps) {
  const controls = useRef<ControlsRef>(null)
  const { camera } = useThree()
  const desiredPosition = useRef<Vector3 | null>(null)
  const desiredTarget = useRef<Vector3 | null>(null)

  if (!desiredPosition.current) {
    desiredPosition.current = camera.position.clone()
    desiredTarget.current = camera.position.clone().set(0, 1.2, 0)
  }

  useFrame((_, delta) => {
    if (!controls.current || !desiredPosition.current || !desiredTarget.current) return

    desiredPosition.current.set(...focus.position)
    desiredTarget.current.set(...focus.target)

    const smoothing = 1 - Math.exp(-3.2 * delta)
    camera.position.lerp(desiredPosition.current, smoothing)
    controls.current.target.lerp(desiredTarget.current, smoothing)
    controls.current.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      minDistance={7}
      maxDistance={27}
      maxPolarAngle={Math.PI / 2.05}
      enableDamping
      dampingFactor={0.06}
    />
  )
}
