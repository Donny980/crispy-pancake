import { useEffect, useRef, useState } from 'react'
import { useSpring } from '@react-spring/three'
import { useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import type { ElementRef } from 'react'

type ControlsRef = ElementRef<typeof OrbitControls>
type CameraMode = 'free' | 'transitioning'

type CameraRigProps = {
  focus: {
    position: [number, number, number]
    target: [number, number, number]
  }
}

const defaultFocus = {
  position: [13, 10, 15] as [number, number, number],
  target: [0, 1.2, 0] as [number, number, number],
}

export default function CameraRig({ focus }: CameraRigProps) {
  const controls = useRef<ControlsRef>(null)
  const transitionId = useRef(0)
  const { camera } = useThree()
  const [mode, setMode] = useState<CameraMode>('free')

  const [springs, springApi] = useSpring(() => ({
    px: defaultFocus.position[0],
    py: defaultFocus.position[1],
    pz: defaultFocus.position[2],
    tx: defaultFocus.target[0],
    ty: defaultFocus.target[1],
    tz: defaultFocus.target[2],
    config: { mass: 1, tension: 150, friction: 28 },
  }))

  useEffect(() => {
    const activeControls = controls.current
    if (!activeControls) return

    // Invalidate the previous request before stopping it. A stopped spring may
    // still deliver onRest, but only the newest request may release the camera.
    const requestId = ++transitionId.current
    springApi.stop()

    springApi.set({
      px: camera.position.x,
      py: camera.position.y,
      pz: camera.position.z,
      tx: activeControls.target.x,
      ty: activeControls.target.y,
      tz: activeControls.target.z,
    })

    setMode('transitioning')
    springApi.start({
      px: focus.position[0],
      py: focus.position[1],
      pz: focus.position[2],
      tx: focus.target[0],
      ty: focus.target[1],
      tz: focus.target[2],
      onRest: (result) => {
        if (result.finished && transitionId.current === requestId) {
          setMode('free')
        }
      },
    })

    return () => {
      // Invalidate callbacks from this effect before stopping its animation.
      if (transitionId.current === requestId) {
        transitionId.current += 1
        springApi.stop()
      }
    }
  }, [
    camera,
    focus.position[0],
    focus.position[1],
    focus.position[2],
    focus.target[0],
    focus.target[1],
    focus.target[2],
    springApi,
  ])

  useFrame(() => {
    if (mode !== 'transitioning' || !controls.current) return

    camera.position.set(springs.px.get(), springs.py.get(), springs.pz.get())
    controls.current.target.set(springs.tx.get(), springs.ty.get(), springs.tz.get())
    controls.current.update()
  })

  return (
    <>
      <OrbitControls
        ref={controls}
        makeDefault
        enabled={mode === 'free'}
        minDistance={7}
        maxDistance={27}
        maxPolarAngle={Math.PI / 2.05}
        enableDamping
        dampingFactor={0.06}
      />
      {mode === 'transitioning' && (
        <Html fullscreen style={{ pointerEvents: 'none' }} zIndexRange={[100, 0]}>
          <div className="camera-transition-indicator" role="status" aria-live="polite">
            <span className="camera-transition-dot" />
            MOVING TO DESTINATION
          </div>
        </Html>
      )}
    </>
  )
}
