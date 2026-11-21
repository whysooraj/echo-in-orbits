'use client'

import Modal from './Modal'
import CreateStar from './CreateStar'
import StarViewer from './StarViewer'
import PlanetariumHUD from './PlanetariumHUD'
import CelestialHeroOverlay from './CelestialHeroOverlay'
import { useAppStore } from '@/lib/store'

export default function UIOverlay() {
    const {
        isCreateOpen,
        setIsCreateOpen,
        selectedStarId,
        selectStar
    } = useAppStore()

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-hidden">
            {/* Celestial Hero Briefing Overlay */}
            <CelestialHeroOverlay />

            {/* Planetarium HUD Telemetry & Controls */}
            <PlanetariumHUD />

            {/* Bottom-Center: Floating "Write an Echo" CTA */}
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="group relative px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-black rounded-full font-light uppercase tracking-widest text-xs sm:text-sm transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] cursor-pointer"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        <span>Write an Echo</span>
                    </span>
                    <div className="absolute inset-0 rounded-full bg-white blur-md opacity-25 group-hover:opacity-40 transition-opacity" />
                </button>
            </div>

            {/* Modals */}
            <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)}>
                <CreateStar
                    onSuccess={() => {
                        setIsCreateOpen(false)
                        window.location.reload()
                    }}
                    onCancel={() => setIsCreateOpen(false)}
                />
            </Modal>

            <Modal isOpen={!!selectedStarId} onClose={() => selectStar(null)}>
                {selectedStarId && <StarViewer id={selectedStarId} onClose={() => selectStar(null)} />}
            </Modal>
        </div>
    )
}
