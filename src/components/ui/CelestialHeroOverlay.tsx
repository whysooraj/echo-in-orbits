'use client'

import { useAppStore, GALAXIES } from '@/lib/store'

export default function CelestialHeroOverlay() {
    const {
        introDismissed,
        setIntroDismissed,
        setIsCreateOpen,
        setActiveGalaxy,
        activeGalaxy
    } = useAppStore()

    if (introDismissed) {
        return (
            <div className="absolute top-16 sm:top-20 left-4 sm:left-8 z-20 pointer-events-auto">
                <button
                    onClick={() => setIntroDismissed(false)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-black/70 hover:bg-black/90 border border-white/15 hover:border-white/30 rounded-full text-white/70 hover:text-white transition-all text-xs font-light tracking-wider backdrop-blur-md cursor-pointer"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
                    <span className="uppercase tracking-widest text-[10px] font-mono">Mission Briefing</span>
                </button>
            </div>
        )
    }

    return (
        <div className="absolute top-16 sm:top-20 left-4 right-4 sm:left-8 sm:right-auto sm:max-w-xl z-20 pointer-events-auto transition-all animate-fade-in select-none">
            <div className="bg-black/80 backdrop-blur-xl border border-white/15 rounded-2xl p-5 sm:p-7 shadow-[0_0_60px_rgba(0,0,0,0.8)] space-y-4">
                {/* Header row */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                        <span className="text-[10px] text-white/50 tracking-[0.25em] font-mono uppercase">
                            Deep Space Observatory // Public Feed
                        </span>
                    </div>
                    <button
                        onClick={() => setIntroDismissed(true)}
                        className="text-white/40 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10 cursor-pointer"
                        aria-label="Dismiss Briefing"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Primary SSS Headline */}
                <div className="space-y-2">
                    <h1 className="text-2xl sm:text-4xl font-light tracking-tight text-white leading-tight">
                        Thoughts adrift in the infinite cosmos.
                    </h1>
                    <p className="text-xs sm:text-sm font-light text-white/70 leading-relaxed">
                        An immersive spatial universe where anonymous messages orbit as radiant stars across galactic coordinates.
                    </p>
                </div>

                {/* Technical Coordinates & Features List */}
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-white/10 text-center font-mono">
                    <div className="bg-white/5 p-2 rounded-lg">
                        <div className="text-[10px] text-white/40 uppercase tracking-wider">Access</div>
                        <div className="text-xs text-emerald-300 font-light mt-0.5">Zero Barrier</div>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg">
                        <div className="text-[10px] text-white/40 uppercase tracking-wider">Topology</div>
                        <div className="text-xs text-white/90 font-light mt-0.5">200u Dome</div>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg">
                        <div className="text-[10px] text-white/40 uppercase tracking-wider">Sectors</div>
                        <div className="text-xs text-white/90 font-light mt-0.5">5 Galaxies</div>
                    </div>
                </div>

                {/* Sector Jump Pills */}
                <div className="space-y-1.5">
                    <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">
                        Galactic Coordinates
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {Object.entries(GALAXIES).map(([key, config]) => (
                            <button
                                key={key}
                                onClick={() => {
                                    setActiveGalaxy(key)
                                }}
                                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-light border transition-all cursor-pointer ${
                                    activeGalaxy === key
                                        ? 'bg-white/20 border-white/40 text-white'
                                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: config.color }} />
                                <span>{config.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-2 pt-1">
                    <button
                        onClick={() => setIsCreateOpen(true)}
                        className="flex-1 px-4 py-2.5 bg-white text-black hover:bg-white/90 rounded-lg text-xs font-medium tracking-wider uppercase transition-all shadow-sm cursor-pointer"
                    >
                        Write an Echo
                    </button>
                    <button
                        onClick={() => setIntroDismissed(true)}
                        className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-xs text-white font-light tracking-wider uppercase transition-all cursor-pointer"
                    >
                        Fly Through Cosmos
                    </button>
                </div>
            </div>
        </div>
    )
}
