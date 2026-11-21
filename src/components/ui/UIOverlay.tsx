'use client'
import { useState } from 'react'
import Modal from './Modal'
import CreateStar from './CreateStar'
import StarViewer from './StarViewer'
import PlanetariumHUD from './PlanetariumHUD'
import { useAppStore } from '@/lib/store'

export default function UIOverlay() {
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const { selectedStarId, selectStar } = useAppStore()

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
            {/* Planetarium HUD */}
            <PlanetariumHUD />

            {/* Bottom-Center: Create Button */}
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="group relative px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-black rounded-full font-light uppercase tracking-widest text-xs sm:text-sm transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                >
                    <span className="relative z-10">Create Echo</span>
                    <div className="absolute inset-0 rounded-full bg-white blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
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
