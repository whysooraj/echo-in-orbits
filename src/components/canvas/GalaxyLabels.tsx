'use client'

import { Html } from '@react-three/drei'
import { useAppStore, GALAXIES } from '@/lib/store'

interface GalaxyLabelsProps {
    starCounts: Record<string, number>
}

export default function GalaxyLabels({ starCounts }: GalaxyLabelsProps) {
    const { activeGalaxy, setActiveGalaxy } = useAppStore()

    return (
        <>
            {Object.entries(GALAXIES).map(([key, info]) => {
                const isActive = activeGalaxy === key

                return (
                    <Html
                        key={key}
                        position={info.position}
                        center
                        distanceFactor={110}
                        style={{
                            pointerEvents: 'auto',
                            userSelect: 'none',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <button
                            onClick={() => setActiveGalaxy(isActive ? null : key)}
                            className={`group flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
                                isActive ? 'scale-110' : 'hover:scale-105'
                            }`}
                        >
                            <span className="text-[9px] text-white/40 tracking-[0.25em] font-mono uppercase">
                                {info.sector}
                            </span>
                            <div
                                className="text-xl sm:text-2xl font-light tracking-[0.3em] uppercase transition-all"
                                style={{
                                    color: info.color,
                                    textShadow: isActive
                                        ? `0 0 25px ${info.color}, 0 0 50px ${info.color}80`
                                        : `0 0 15px ${info.color}60`,
                                    filter: 'blur(0.2px)'
                                }}
                            >
                                {info.name}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: info.color }} />
                                <span className="text-[11px] text-white/60 font-mono tracking-widest">
                                    {starCounts[key] || 0} ECHOES
                                </span>
                            </div>
                            <div className="text-[10px] text-white/30 font-light max-w-[180px] text-center mt-0.5 line-clamp-1">
                                {info.description}
                            </div>
                        </button>
                    </Html>
                )
            })}
        </>
    )
}
