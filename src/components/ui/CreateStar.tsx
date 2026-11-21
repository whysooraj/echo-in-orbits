'use client'
import { useState } from 'react'
import { useAuth, useUser, SignInButton } from '@clerk/nextjs'
import { addDays, format } from 'date-fns'
import { cosmicAudio } from '@/lib/audio'
import { GALAXIES } from '@/lib/store'

interface CreateStarProps {
    onSuccess: (newStar: any) => void
    onCancel: () => void
}

export default function CreateStar({ onSuccess, onCancel }: CreateStarProps) {
    const { getToken } = useAuth()
    const { user } = useUser()
    const [content, setContent] = useState('')
    const [category, setCategory] = useState<string>('hope')
    const [visibility, setVisibility] = useState<'public' | 'private'>('public')
    const [date, setDate] = useState(format(addDays(new Date(), 7), 'yyyy-MM-dd'))
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    // Generate or retrieve session ID for anonymous users
    const getSessionId = () => {
        if (typeof window === 'undefined') return null
        let sessionId = localStorage.getItem('echos_session_id')
        if (!sessionId) {
            sessionId = crypto.randomUUID()
            localStorage.setItem('echos_session_id', sessionId)
        }
        return sessionId
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const token = await getToken()
            const sessionId = getSessionId()

            const res = await fetch('/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify({
                    content,
                    category,
                    visibility,
                    deliveryDate: new Date(date).toISOString(),
                    sessionId
                })
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data.error || 'Failed to create star')

            cosmicAudio.playEchoCastSound()
            onSuccess(data)
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full space-y-5">
            <div className="border-b border-white/10 pb-4">
                <div className="text-[10px] text-white/40 tracking-[0.25em] font-mono uppercase mb-1">
                    Transmission Deck // Public Access
                </div>
                <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">
                    Cast an Echo into Orbit
                </h2>
                <p className="text-xs text-white/60 font-light mt-1">
                    Anonymous broadcast mapped to celestial coordinates on the cosmic sphere.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Galaxy Category Picker */}
                <div>
                    <label className="block text-[11px] font-medium tracking-wider text-white/70 uppercase mb-2">
                        Galactic Sector
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {Object.entries(GALAXIES).map(([key, config]) => {
                            const isSelected = category === key
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setCategory(key)}
                                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                                        isSelected
                                            ? 'bg-white/15 border-white/40 shadow-sm'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                                    }`}
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <span
                                            className="w-2 h-2 rounded-full shrink-0"
                                            style={{ backgroundColor: config.color }}
                                        />
                                        <span className="text-xs font-light text-white tracking-wide">
                                            {config.name}
                                        </span>
                                    </div>
                                    <div className="text-[10px] text-white/40 font-light line-clamp-1">
                                        {config.description}
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Message Content */}
                <div>
                    <div className="flex justify-between items-center mb-1.5">
                        <label className="text-[11px] font-medium tracking-wider text-white/70 uppercase">
                            Message Transmission
                        </label>
                        <span className="text-[10px] font-mono text-white/40">
                            {content.length}/500
                        </span>
                    </div>
                    <textarea
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        className="w-full h-24 sm:h-28 px-3 py-2.5 bg-black/70 border border-white/15 rounded-lg text-white placeholder-white/25 focus:outline-none focus:border-white/40 resize-none font-light text-sm"
                        placeholder="Broadcast your thought, confession, or wisdom into space..."
                        required
                        minLength={10}
                        maxLength={500}
                    />
                </div>

                {/* Visibility Toggle */}
                <div>
                    <label className="block text-[11px] font-medium tracking-wider text-white/70 uppercase mb-1.5">
                        Visibility Status
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => setVisibility('public')}
                            className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                                visibility === 'public'
                                    ? 'bg-white/15 border-white/40'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                        >
                            <div className="text-xs font-light text-white mb-0.5">Public Star</div>
                            <div className="text-[10px] text-white/40 font-light">
                                Radiates in the open cosmos for all visitors
                            </div>
                        </button>

                        <button
                            type="button"
                            onClick={() => setVisibility('private')}
                            className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                                visibility === 'private'
                                    ? 'bg-white/15 border-white/40'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                        >
                            <div className="text-xs font-light text-white mb-0.5">Private Capsule</div>
                            <div className="text-[10px] text-white/40 font-light">
                                Locked starlight visible only with secret key
                            </div>
                        </button>
                    </div>
                </div>

                {/* Private capsule sign-in helper */}
                {visibility === 'private' && !user && (
                    <div className="p-3 bg-white/5 border border-white/15 rounded-lg">
                        <p className="text-xs text-white/70 font-light mb-2">
                            Private capsules link to your user account so only you can unlock them later.
                        </p>
                        <SignInButton mode="modal">
                            <button
                                type="button"
                                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 border border-white/20 rounded text-xs font-light text-white tracking-wider uppercase transition-colors"
                            >
                                Authenticate Profile
                            </button>
                        </SignInButton>
                    </div>
                )}

                {/* Notification Date */}
                <div>
                    <label className="block text-[11px] font-medium tracking-wider text-white/70 uppercase mb-1.5">
                        Cosmic Orbit Date
                    </label>
                    <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="w-full px-3 py-2 bg-black/70 border border-white/15 rounded-lg text-white text-xs font-mono focus:outline-none focus:border-white/40"
                        min={format(addDays(new Date(), 1), 'yyyy-MM-dd')}
                    />
                </div>

                {error && (
                    <div className="p-2.5 bg-red-950/40 border border-red-500/30 rounded-lg text-xs text-red-300 font-light">
                        {error}
                    </div>
                )}

                <div className="flex gap-2 pt-2 border-t border-white/10">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg text-xs text-white/80 font-light tracking-wider uppercase transition-colors cursor-pointer"
                        disabled={loading}
                    >
                        Dismiss
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-white text-black hover:bg-white/90 rounded-lg text-xs font-medium tracking-wider uppercase transition-colors disabled:opacity-40 cursor-pointer shadow-sm"
                        disabled={loading || content.length < 10}
                    >
                        {loading ? 'Transmitting...' : 'Cast Echo'}
                    </button>
                </div>
            </form>
        </div>
    )
}
