'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'

export default function PlanetariumHUD() {
    const { constellationMode, toggleConstellationMode } = useAppStore()
    const [showControls, setShowControls] = useState(false)

    return (
        <>
            {/* Top-Left: Controls below Navbar */}
            <div className="absolute top-16 sm:top-20 left-4 sm:left-8 z-20 space-y-3 pointer-events-auto select-none">
                {/* Logo/Title */}
                <div className="space-y-0.5">
                    <h1 className="text-lg sm:text-2xl font-light tracking-[0.3em] sm:tracking-[0.4em] text-white/90 uppercase">
                        Echoes
                    </h1>
                    <p className="text-[9px] sm:text-[10px] text-white/30 tracking-[0.25em] uppercase font-light">
                        Cosmic Observatory
                    </p>
                </div>

                {/* Constellation Toggle */}
                <button
                    onClick={toggleConstellationMode}
                    className="group flex items-center gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg transition-all"
                >
                    <div
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-2 flex items-center justify-center transition-all ${
                            constellationMode ? 'border-white bg-white' : 'border-white/30 bg-transparent'
                        }`}
                    >
                        {constellationMode && (
                            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </div>
                    <span className="text-xs sm:text-sm text-white/70 group-hover:text-white/90 font-light tracking-wider transition-colors">
                        Constellations
                    </span>
                </button>
            </div>

            {/* Bottom-Right: Controls Instructions (collapsible on mobile) */}
            <div className="absolute bottom-6 sm:bottom-8 right-4 sm:right-8 z-20 pointer-events-auto">
                {/* Mobile Toggle Button */}
                <button
                    onClick={() => setShowControls(prev => !prev)}
                    className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-xs text-white/70 hover:text-white"
                >
                    <svg className="w-3.5 h-3.5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{showControls ? 'Close' : 'Controls'}</span>
                </button>

                {/* Controls Box: visible on desktop, or toggled on mobile */}
                <div
                    className={`${
                        showControls ? 'block' : 'hidden'
                    } md:block absolute bottom-10 right-0 md:static bg-black/70 backdrop-blur-md border border-white/10 rounded-lg p-3.5 sm:p-4 space-y-2.5 sm:space-y-3 w-[260px] sm:w-[280px] shadow-xl`}
                >
                    <div className="flex items-center justify-between text-[10px] text-white/30 tracking-[0.3em] uppercase font-light">
                        <span>Controls</span>
                        <span className="text-[9px] text-white/40 md:hidden">(Tap to dismiss)</span>
                    </div>

                    {/* Touch Controls */}
                    <div className="space-y-1.5">
                        <div className="text-[9px] text-white/40 tracking-wider uppercase font-medium">Touch</div>
                        <div className="space-y-1 text-[10px] sm:text-[11px] text-white/60 font-light">
                            <div className="flex items-start gap-1.5">
                                <span className="text-white/30 shrink-0">•</span>
                                <span>Pinch with two fingers to zoom</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                                <span className="text-white/30 shrink-0">•</span>
                                <span>Drag with one finger to rotate</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                                <span className="text-white/30 shrink-0">•</span>
                                <span>Tap star to inspect echo</span>
                            </div>
                        </div>
                    </div>

                    {/* Mouse Controls */}
                    <div className="space-y-1.5 pt-2 border-t border-white/5">
                        <div className="text-[9px] text-white/40 tracking-wider uppercase font-medium">Mouse</div>
                        <div className="space-y-1 text-[10px] sm:text-[11px] text-white/60 font-light">
                            <div className="flex items-start gap-1.5">
                                <span className="text-white/30 shrink-0">•</span>
                                <span>Scroll wheel to zoom</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                                <span className="text-white/30 shrink-0">•</span>
                                <span>Click & drag to rotate</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                                <span className="text-white/30 shrink-0">•</span>
                                <span>Click star to view echo</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
