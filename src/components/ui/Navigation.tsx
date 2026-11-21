'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import { useAppStore, GALAXIES } from '@/lib/store'
import { useState } from 'react'

export default function Navigation() {
    const pathname = usePathname()
    const {
        activeGalaxy,
        setActiveGalaxy,
        constellationMode,
        toggleConstellationMode,
        audioEnabled,
        toggleAudio
    } = useAppStore()

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const isObservatory = pathname === '/' || pathname === '/planetarium'

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/75 backdrop-blur-md border-b border-white/10 select-none">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4">
                {/* Brand & Observatory Telemetry */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/"
                        className="flex items-center gap-2 group"
                    >
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                        <span className="text-sm sm:text-base font-light tracking-[0.25em] sm:tracking-[0.3em] uppercase text-white group-hover:text-white/80 transition-colors">
                            Echoes
                        </span>
                    </Link>
                    <span className="hidden lg:inline-block text-[10px] text-white/30 font-mono tracking-widest pl-2 border-l border-white/10">
                        CELESTIAL SPHERE // PUBLIC OBSERVATORY
                    </span>
                </div>

                {/* Center: Galaxy Sector Selector (visible when in 3D celestial view) */}
                {isObservatory && (
                    <div className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-full text-xs">
                        <button
                            onClick={() => setActiveGalaxy(null)}
                            className={`px-3 py-1 rounded-full text-[11px] font-light tracking-wider uppercase transition-all cursor-pointer ${
                                !activeGalaxy
                                    ? 'bg-white text-black font-normal shadow-sm'
                                    : 'text-white/60 hover:text-white'
                            }`}
                        >
                            All Sectors
                        </button>
                        {Object.entries(GALAXIES).map(([key, config]) => {
                            const isActive = activeGalaxy === key
                            return (
                                <button
                                    key={key}
                                    onClick={() => setActiveGalaxy(isActive ? null : key)}
                                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-light tracking-wider uppercase transition-all cursor-pointer ${
                                        isActive
                                            ? 'bg-white/20 text-white border border-white/30 shadow-xs'
                                            : 'text-white/60 hover:text-white'
                                    }`}
                                >
                                    <span
                                        className="w-1.5 h-1.5 rounded-full"
                                        style={{ backgroundColor: config.color }}
                                    />
                                    <span>{config.name.split(' ')[0]}</span>
                                </button>
                            )
                        })}
                    </div>
                )}

                {/* Right Actions: Audio, Constellations, Docs, Auth */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {/* Audio Synth Ambience Toggle */}
                    {isObservatory && (
                        <button
                            onClick={toggleAudio}
                            aria-label="Toggle Cosmic Synth Ambience"
                            title={audioEnabled ? "Mute Cosmic Ambience" : "Enable Cosmic Synth Ambience"}
                            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-light tracking-wider transition-all cursor-pointer ${
                                audioEnabled
                                    ? 'bg-white/15 border-white/30 text-white'
                                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                            }`}
                        >
                            <div className="flex items-end gap-0.5 h-3 w-3">
                                <span
                                    className={`w-0.5 bg-current rounded-full transition-all ${
                                        audioEnabled ? 'h-3 animate-pulse' : 'h-1 opacity-40'
                                    }`}
                                />
                                <span
                                    className={`w-0.5 bg-current rounded-full transition-all ${
                                        audioEnabled ? 'h-2 animate-pulse delay-75' : 'h-1.5 opacity-40'
                                    }`}
                                />
                                <span
                                    className={`w-0.5 bg-current rounded-full transition-all ${
                                        audioEnabled ? 'h-2.5 animate-pulse delay-150' : 'h-1 opacity-40'
                                    }`}
                                />
                            </div>
                            <span className="hidden sm:inline text-[11px] uppercase tracking-widest font-mono">
                                {audioEnabled ? 'Ambience' : 'Audio Off'}
                            </span>
                        </button>
                    )}

                    {/* Constellation Toggle */}
                    {isObservatory && (
                        <button
                            onClick={toggleConstellationMode}
                            title="Toggle Constellation Lines"
                            className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border text-xs font-light tracking-wider transition-all cursor-pointer ${
                                constellationMode
                                    ? 'bg-white/15 border-white/30 text-white'
                                    : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
                            }`}
                        >
                            <span className="hidden sm:inline text-[11px] uppercase tracking-widest font-mono">
                                Lines
                            </span>
                            <svg className="sm:hidden w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="5" cy="5" r="2" />
                                <circle cx="19" cy="8" r="2" />
                                <circle cx="12" cy="19" r="2" />
                                <line x1="5" y1="5" x2="19" y2="8" />
                                <line x1="19" y1="8" x2="12" y2="19" />
                            </svg>
                        </button>
                    )}

                    {/* Documentation link */}
                    <Link
                        href="/documentation"
                        className={`text-[11px] font-light uppercase tracking-widest px-2 py-1 transition-colors ${
                            pathname === '/documentation'
                                ? 'text-white border-b border-white'
                                : 'text-white/60 hover:text-white'
                        }`}
                    >
                        Docs
                    </Link>

                    {/* User Auth (Optional, zero barrier) */}
                    <div className="pl-1 sm:pl-2 border-l border-white/10 flex items-center">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="px-2.5 sm:px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-all text-[10px] sm:text-[11px] font-light uppercase tracking-widest text-white/90 cursor-pointer">
                                    Connect
                                </button>
                            </SignInButton>
                        </SignedOut>
                        <SignedIn>
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-6 h-6 sm:w-7 sm:h-7 border border-white/20 transition-all hover:border-white/50"
                                    }
                                }}
                            />
                        </SignedIn>
                    </div>

                    {/* Mobile Sector Menu Toggle */}
                    {isObservatory && (
                        <button
                            onClick={() => setMobileMenuOpen(prev => !prev)}
                            className="md:hidden p-1.5 text-white/70 hover:text-white bg-white/5 border border-white/10 rounded-md cursor-pointer"
                            aria-label="Toggle Galaxies"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Sector Drawer */}
            {isObservatory && mobileMenuOpen && (
                <div className="md:hidden px-4 py-3 bg-black/95 border-b border-white/10 space-y-2">
                    <div className="text-[10px] text-white/40 tracking-[0.25em] font-mono uppercase mb-1">
                        Select Galactic Sector
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                        <button
                            onClick={() => {
                                setActiveGalaxy(null)
                                setMobileMenuOpen(false)
                            }}
                            className={`p-2 rounded text-left text-xs font-light uppercase tracking-wider ${
                                !activeGalaxy ? 'bg-white text-black' : 'bg-white/5 text-white/70'
                            }`}
                        >
                            All Sectors
                        </button>
                        {Object.entries(GALAXIES).map(([key, config]) => {
                            const isActive = activeGalaxy === key
                            return (
                                <button
                                    key={key}
                                    onClick={() => {
                                        setActiveGalaxy(key)
                                        setMobileMenuOpen(false)
                                    }}
                                    className={`p-2 rounded text-left text-xs font-light tracking-wide flex items-center gap-2 ${
                                        isActive ? 'bg-white/20 text-white border border-white/30' : 'bg-white/5 text-white/70'
                                    }`}
                                >
                                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: config.color }} />
                                    <span className="truncate">{config.name}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            )}
        </header>
    )
}
