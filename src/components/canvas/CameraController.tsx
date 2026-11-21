'use client'
import { useRef, useEffect } from 'react'
import { extend, useThree, useFrame } from '@react-three/fiber'
import CameraControls from 'camera-controls'
import * as THREE from 'three'
import { useAppStore, GALAXIES } from '@/lib/store'

CameraControls.install({ THREE: THREE })
extend({ CameraControls })

export default function CameraController() {
    const ref = useRef<CameraControls>(null)
    const camera = useThree((state) => state.camera)
    const gl = useThree((state) => state.gl)
    const { activeGalaxy } = useAppStore()

    useFrame((_, delta) => {
        ref.current?.update(delta)
    })

    // Look at center on initial mount
    useEffect(() => {
        if (ref.current) {
            ref.current.setLookAt(0, 0, 400, 0, 0, 0, false)
        }
    }, [])

    // Smoothly fly camera to selected galaxy sector
    useEffect(() => {
        if (!ref.current) return

        if (activeGalaxy && GALAXIES[activeGalaxy]) {
            const cfg = GALAXIES[activeGalaxy]
            ref.current.setLookAt(
                cfg.cameraPos[0],
                cfg.cameraPos[1],
                cfg.cameraPos[2],
                cfg.lookAt[0],
                cfg.lookAt[1],
                cfg.lookAt[2],
                true
            )
        } else if (activeGalaxy === null) {
            ref.current.setLookAt(0, 0, 400, 0, 0, 0, true)
        }
    }, [activeGalaxy])

    return (
        // @ts-ignore - TS doesn't know about extended cameraControls primitive
        <cameraControls
            ref={ref}
            args={[camera, gl.domElement]}
            minDistance={10}
            maxDistance={850}
            dollySpeed={0.6}
            truckSpeed={0.5}
            touches={{
                one: 1, // ROTATE
                two: 2, // TOUCH_DOLLY_TRUCK
                three: 0
            }}
            smoothTime={0.4}
        />
    )
}
