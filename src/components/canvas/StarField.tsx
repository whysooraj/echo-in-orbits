'use client'
import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Points, Float32BufferAttribute, Color, AdditiveBlending } from 'three'
import { calculateBrightness } from '@/lib/utils'
import { useAppStore } from '@/lib/store'
import { cosmicAudio } from '@/lib/audio'
import ConstellationLines from './ConstellationLines'
import GalaxyLabels from './GalaxyLabels'

interface Star {
    id: string
    position: [number, number, number]
    isLocked: boolean
    likes: number
    category?: string
}

export default function StarField() {
    const pointsRef = useRef<Points>(null)
    const [stars, setStars] = useState<Star[]>([])
    const { selectStar, constellationMode, activeGalaxy } = useAppStore()
    const { raycaster } = useThree()

    // Fetch stars on mount
    useEffect(() => {
        fetch('/api/messages')
            .then(res => {
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
                const contentType = res.headers.get('content-type')
                if (!contentType || !contentType.includes('application/json')) {
                    throw new Error('Response is not JSON')
                }
                return res.json()
            })
            .then(data => {
                if (Array.isArray(data)) setStars(data)
            })
            .catch(err => {
                console.error('Failed to fetch stars:', err)
                setStars([])
            })
    }, [])

    useEffect(() => {
        if (raycaster.params.Points) {
            raycaster.params.Points.threshold = 24
        }
    }, [raycaster])

    // Calculate star counts by category
    const starCounts = useMemo(() => {
        const counts: Record<string, number> = {
            hope: 0,
            regret: 0,
            advice: 0,
            dream: 0,
            gratitude: 0
        }
        stars.forEach(star => {
            if (star.category && counts[star.category] !== undefined) {
                counts[star.category]++
            }
        })
        return counts
    }, [stars])

    // Create geometry and attributes with activeGalaxy highlighting
    const { positions, colors, sizes } = useMemo(() => {
        const positions: number[] = []
        const colors: number[] = []
        const sizes: number[] = []

        const categoryColors: Record<string, string> = {
            hope: '#fbbf24',
            regret: '#a78bfa',
            advice: '#38bdf8',
            dream: '#f472b6',
            gratitude: '#34d399'
        }

        stars.forEach((star) => {
            positions.push(star.position[0], star.position[1], star.position[2])

            const isCurrentCategory = !activeGalaxy || star.category === activeGalaxy

            const colorHex = star.category
                ? categoryColors[star.category] || '#ffeebb'
                : (star.isLocked ? '#88ccff' : '#ffeebb')

            const color = new Color(colorHex)
            const brightness = calculateBrightness(star.isLocked, star.likes)

            if (isCurrentCategory) {
                color.multiplyScalar(brightness * 1.6)
                sizes.push(star.isLocked ? 36.0 : (activeGalaxy ? 58.0 : 46.0))
            } else {
                // Dim non-selected galaxies slightly for clear focus
                color.multiplyScalar(brightness * 0.5)
                sizes.push(star.isLocked ? 20.0 : 28.0)
            }

            colors.push(color.r, color.g, color.b)
        })

        return {
            positions: new Float32BufferAttribute(positions, 3),
            colors: new Float32BufferAttribute(colors, 3),
            sizes: new Float32BufferAttribute(sizes, 1)
        }
    }, [stars, activeGalaxy])

    const shaderRef = useRef<any>(null)

    // Animate star pulsing
    useFrame((state) => {
        if (shaderRef.current) {
            shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime
        }
    })

    return (
        <>
            {/* Visual Points for celestial glow effect */}
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" args={[positions.array, 3]} />
                    <bufferAttribute attach="attributes-color" args={[colors.array, 3]} />
                    <bufferAttribute attach="attributes-size" args={[sizes.array, 1]} />
                </bufferGeometry>
                <shaderMaterial
                    ref={shaderRef}
                    transparent
                    depthWrite={false}
                    blending={AdditiveBlending}
                    uniforms={{
                        uTime: { value: 0 }
                    }}
                    vertexShader={`
                        uniform float uTime;
                        attribute float size;
                        attribute vec3 color;
                        varying vec3 vColor;
                        void main() {
                            vColor = color;
                            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                            
                            // Organic pulsing effect
                            float pulse = 1.0 + sin(uTime * 0.6 + position.x * 0.08) * 0.12;
                            gl_PointSize = size * pulse * (300.0 / -mvPosition.z);
                            gl_Position = projectionMatrix * mvPosition;
                        }
                    `}
                    fragmentShader={`
                        varying vec3 vColor;
                        void main() {
                            float r = distance(gl_PointCoord, vec2(0.5));
                            if (r > 0.5) discard;
                            
                            // High-end celestial falloff
                            float alpha = 1.0 - (r * 2.0);
                            alpha = pow(alpha, 1.6);
                            
                            // Radiant crystalline star core
                            float core = 1.0 - smoothstep(0.0, 0.25, r);
                            vec3 finalColor = vColor * (1.0 + core * 0.7);
                            
                            gl_FragColor = vec4(finalColor, alpha);
                        }
                    `}
                />
            </points>

            {/* Clickable hitboxes for stars - generous radius for mobile touch & desktop */}
            {stars.map((star) => (
                <mesh
                    key={star.id}
                    position={star.position}
                    onClick={(e) => {
                        e.stopPropagation()
                        cosmicAudio.playStarChime(star.category)
                        selectStar(star.id)
                    }}
                    onPointerOver={() => {
                        if (typeof document !== 'undefined') document.body.style.cursor = 'pointer'
                    }}
                    onPointerOut={() => {
                        if (typeof document !== 'undefined') document.body.style.cursor = 'default'
                    }}
                >
                    <sphereGeometry args={[14, 12, 12]} />
                    <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                </mesh>
            ))}

            {/* Constellation Lines */}
            <ConstellationLines stars={stars} visible={constellationMode} />

            {/* Galaxy Labels */}
            <GalaxyLabels starCounts={starCounts} />
        </>
    )
}
