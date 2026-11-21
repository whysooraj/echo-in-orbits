'use client'
import { useState } from 'react'
import { useAuth, useUser, SignInButton } from '@clerk/nextjs'
import { addDays, format } from 'date-fns'

interface CreateStarProps {
    onSuccess: (newStar: any) => void
    onCancel: () => void
}

const CATEGORIES = {
    hope: { label: 'Hope', emoji: '✨', color: '#fbbf24', description: 'Dreams & aspirations' },
    regret: { label: 'Regret', emoji: '💭', color: '#8b5cf6', description: 'Lessons learned' },
    advice: { label: 'Advice', emoji: '💡', color: '#3b82f6', description: 'Wisdom to share' },
    dream: { label: 'Dream', emoji: '🌙', color: '#ec4899', description: 'Future visions' },
    gratitude: { label: 'Gratitude', emoji: '🙏', color: '#10b981', description: 'Thankful moments' }
}

export default function CreateStar({ onSuccess, onCancel }: CreateStarProps) {
    const { getToken } = useAuth()
    const { user } = useUser()
    const [content, setContent] = useState('')
    const [category, setCategory] = useState<keyof typeof CATEGORIES>('hope')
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

            onSuccess(data)
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full">
            <h2 className="text-xl sm:text-2xl font-light text-white mb-5 sm:mb-6 tracking-wide">Create New Echo</h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {/* Galaxy Category Picker */}
                <div>
                    <label className="block text-xs sm:text-sm font-light text-white/70 mb-2 tracking-wide">
                        Choose Your Galaxy
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                        {Object.entries(CATEGORIES).map(([key, config]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setCategory(key as keyof typeof CATEGORIES)}
                                className={`p-2.5 sm:p-3 rounded-lg border text-left transition-all ${
                                    category === key
                                        ? 'bg-white/15 border-white/40 scale-[1.01]'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                                }`}
                            >
                                <div className="text-lg sm:text-xl mb-1">{config.emoji}</div>
                                <div className="text-xs sm:text-sm font-light text-white">
                                    {config.label}
                                </div>
                                <div className="text-[10px] text-white/50 mt-0.5 font-light line-clamp-1">
                                    {config.description}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Visibility Toggle */}
                <div>
                    <label className="block text-xs sm:text-sm font-light text-white/70 mb-2 tracking-wide">
                        Visibility
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={() => setVisibility('public')}
                            className={`p-3 rounded-lg border text-left transition-all ${
                                visibility === 'public'
                                    ? 'bg-white/15 border-white/40'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                        >
                            <div className="text-base sm:text-lg mb-1">🌍</div>
                            <div className="text-xs sm:text-sm font-light text-white">Public Echo</div>
                            <div className="text-[10px] text-white/50 font-light">
                                Visible to all
                            </div>
                        </button>

                        <button
                            type="button"
                            onClick={() => setVisibility('private')}
                            className={`p-3 rounded-lg border text-left transition-all ${
                                visibility === 'private'
                                    ? 'bg-white/15 border-white/40'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                        >
                            <div className="text-base sm:text-lg mb-1">🔒</div>
                            <div className="text-xs sm:text-sm font-light text-white">Private Capsule</div>
                            <div className="text-[10px] text-white/50 font-light">
                                Only you can see
                            </div>
                        </button>
                    </div>
                </div>

                {/* Smart Auth Prompt */}
                {visibility === 'private' && !user && (
                    <div className="p-3 sm:p-4 bg-white/5 border border-white/20 rounded-lg">
                        <div className="flex items-start gap-2.5 sm:gap-3">
                            <span className="text-lg sm:text-xl">💡</span>
                            <div className="flex-1">
                                <p className="text-xs sm:text-sm text-white/80 mb-2 font-light">
                                    Private messages require an account to retrieve later.
                                </p>
                                <SignInButton mode="modal">
                                    <button type="button" className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-xs text-white font-light transition-colors">
                                        Sign in or create account
                                    </button>
                                </SignInButton>
                                <p className="text-[10px] text-white/40 mt-1.5 font-light">
                                    Or keep "Public Echo" to post anonymously
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Message Content */}
                <div>
                    <label className="block text-xs sm:text-sm font-light text-white/70 mb-1.5 tracking-wide">Your Message</label>
                    <textarea
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        className="w-full h-24 sm:h-28 px-3 py-2.5 bg-black/60 border border-white/20 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-white/40 resize-none font-light text-sm"
                        placeholder="Write your echo to the cosmos..."
                        required
                        minLength={10}
                        maxLength={500}
                    />
                    <div className="text-[10px] text-white/40 mt-1 font-light">
                        {content.length}/500 characters
                    </div>
                </div>

                {/* Date */}
                <div>
                    <label className="block text-xs sm:text-sm font-light text-white/70 mb-1.5 tracking-wide">Notification Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="w-full px-3 py-2 bg-black/60 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 font-light text-sm"
                        min={format(addDays(new Date(), 1), 'yyyy-MM-dd')}
                    />
                </div>

                {error && (
                    <div className="p-2.5 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-300 font-light">
                        {error}
                    </div>
                )}

                <div className="flex gap-2 sm:gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-xs sm:text-sm text-white font-light transition-colors"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2.5 bg-white text-black hover:bg-white/90 rounded-lg text-xs sm:text-sm font-light transition-colors disabled:opacity-50"
                        disabled={loading || content.length < 10}
                    >
                        {loading ? 'Creating...' : 'Cast Echo'}
                    </button>
                </div>
            </form>
        </div>
    )
}
