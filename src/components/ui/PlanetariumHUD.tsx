'use client'

import { useState } from 'react'
import { useAppStore, GALAXIES } from '@/lib/store'

export default function PlanetariumHUD() {
    const { coordinates, activeGalaxy, setActiveGalaxy } = useAppStore()
    const [showControls, setShowControls] = useState(false)

    return (
        <>
            {/* Bottom-Left: Live Celestial Telemetry */}
            <div className="absolute bottom-6 sm:bottom-8 left-4 sm:left-8 z-20 pointer-events-auto select-none">
                <div className="bg-black/75 backdrop-blur-md border border-white/10 rounded-xl p-3 sm:p-3.5 space-y-1.5 shadow-xl font-mono">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        <span className="text-[9px] text-white/40 tracking-[0.25em] uppercase">
                            Spherical Telemetry
                        </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/80">
                        <div>
                            <span className="text-white/40 text-[10px]">AZ </span>
                            <span className="tabular-nums font-medium">{coordinates.az.toString().padStart(3, '0')}°</span>
                        </div>
                        <span className="text-white/20">|</span>
                        <div>
                            <span className="text-white/40 text-[10px]">DIST </span>
                            <span className="tabular-nums font-medium">{coordinates.el}u</span>
                        </div>
                    </div>
                    {activeGalaxy && GALAXIES[activeGalaxy] && (
                        <div className="pt-1 border-t border-white/10 flex items-center justify-between gap-3 text-[10px]">
                            <span className="text-white/60 truncate" style={{ color: GALAXIES[activeGalaxy].color }}>
                                {GALAXIES[activeGalaxy].name}
                            </span>
                            <button
                                onClick={() => setActiveGalaxy(null)}
                                className="text-white/40 hover:text-white underline cursor-pointer"
                            >
                                Reset View
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom-Right: Flight Controls Box */}
            <div className="absolute bottom-6 sm:bottom-8 right-4 sm:right-8 z-20 pointer-events-auto">
                {/* Mobile Toggle Button */}
                <button
                    onClick={() => setShowControls(prev => !prev)}
                    className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-black/75 backdrop-blur-md border border-white/20 rounded-full text-xs text-white/70 hover:text-white cursor-pointer"
                >
                    <svg className="w-3.5 h-3.5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{showControls ? 'Dismiss' : 'Controls'}</span>
                </button>

                {/* Controls Box */}
                <div
                    className={`${
                        showControls ? 'block' : 'hidden'
                    } md:block absolute bottom-10 right-0 md:static bg-black/75 backdrop-blur-md border border-white/10 rounded-xl p-3 sm:p-4 space-y-2.5 w-[250px] sm:w-[270px] shadow-xl`}
                >
                    <div className="flex items-center justify-between text-[10px] text-white/40 tracking-[0.25em] uppercase font-mono">
                        <span>Observatory Controls</span>
                        <span className="text-[9px] text-white/40 md:hidden">(Tap to close)</span>
                    </div>

                    <div className="space-y-1.5 text-[11px] text-white/70 font-light">
                        <div className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-white/40" />
                            <span>1 Finger / Drag: Orbit Camera</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-white/40" />
                            <span>Pinch / Scroll: Zoom Space</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-white/40" />
                            <span>Tap Star: Read Echo Message</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
