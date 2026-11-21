'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { cosmicAudio } from './audio'

export interface GalaxyConfig {
    id: string
    name: string
    sector: string
    color: string
    position: [number, number, number]
    lookAt: [number, number, number]
    cameraPos: [number, number, number]
    description: string
}

export const GALAXIES: Record<string, GalaxyConfig> = {
    hope: {
        id: 'hope',
        name: 'Hope Nebula',
        sector: 'SEC-ALPHA // 01',
        color: '#fbbf24',
        position: [140, 100, 0],
        lookAt: [70, 50, 0],
        cameraPos: [290, 160, 60],
        description: 'Aspirations and unwritten horizons'
    },
    regret: {
        id: 'regret',
        name: 'Regret Cluster',
        sector: 'SEC-BETA // 02',
        color: '#a78bfa',
        position: [-140, 100, 0],
        lookAt: [-70, 50, 0],
        cameraPos: [-290, 160, 60],
        description: 'Vulnerability and distilled wisdom'
    },
    advice: {
        id: 'advice',
        name: 'Wisdom Constellation',
        sector: 'SEC-GAMMA // 03',
        color: '#38bdf8',
        position: [0, 100, -140],
        lookAt: [0, 50, -70],
        cameraPos: [60, 160, -290],
        description: 'Guidance across chronological streams'
    },
    dream: {
        id: 'dream',
        name: 'Dream Galaxy',
        sector: 'SEC-DELTA // 04',
        color: '#f472b6',
        position: [0, 100, 140],
        lookAt: [0, 50, 70],
        cameraPos: [60, 160, 290],
        description: 'Infinite visions and cosmic ambition'
    },
    gratitude: {
        id: 'gratitude',
        name: 'Gratitude Expanse',
        sector: 'SEC-EPSILON // 05',
        color: '#34d399',
        position: [0, -140, 0],
        lookAt: [0, -70, 0],
        cameraPos: [0, -290, 160],
        description: 'Reverence for connections made'
    }
}

interface AppState {
    selectedStarId: string | null
    selectStar: (id: string | null) => void
    coordinates: { az: number, el: number }
    setCoordinates: (az: number, el: number) => void
    constellationMode: boolean
    toggleConstellationMode: () => void
    activeGalaxy: string | null
    setActiveGalaxy: (galaxy: string | null) => void
    isCreateOpen: boolean
    setIsCreateOpen: (open: boolean) => void
    audioEnabled: boolean
    toggleAudio: () => void
    introDismissed: boolean
    setIntroDismissed: (dismissed: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
    const [selectedStarId, setSelectedStarId] = useState<string | null>(null)
    const [coordinates, setCoordinatesState] = useState({ az: 0, el: 0 })
    const [constellationMode, setConstellationMode] = useState(true)
    const [activeGalaxy, setActiveGalaxyState] = useState<string | null>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [audioEnabled, setAudioEnabled] = useState(false)
    const [introDismissed, setIntroDismissed] = useState(false)

    const setCoordinates = (az: number, el: number) => {
        setCoordinatesState(prev => {
            if (prev.az === az && prev.el === el) return prev
            return { az, el }
        })
    }

    const toggleConstellationMode = () => {
        setConstellationMode(prev => !prev)
    }

    const setActiveGalaxy = (galaxy: string | null) => {
        setActiveGalaxyState(galaxy)
        if (galaxy) {
            cosmicAudio.playWarpSound()
        }
    }

    const selectStar = (id: string | null) => {
        setSelectedStarId(id)
        if (id) {
            cosmicAudio.playStarChime()
        }
    }

    const toggleAudio = () => {
        const active = cosmicAudio.toggleAmbient()
        setAudioEnabled(active)
    }

    return (
        <AppContext.Provider value={{
            selectedStarId,
            selectStar,
            coordinates,
            setCoordinates,
            constellationMode,
            toggleConstellationMode,
            activeGalaxy,
            setActiveGalaxy,
            isCreateOpen,
            setIsCreateOpen,
            audioEnabled,
            toggleAudio,
            introDismissed,
            setIntroDismissed
        }}>
            {children}
        </AppContext.Provider>
    )
}

export function useAppStore() {
    const context = useContext(AppContext)
    if (!context) throw new Error('useAppStore must be used within AppProvider')
    return context
}
