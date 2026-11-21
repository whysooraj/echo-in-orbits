'use client'
import { useEffect, useState } from 'react'
import { format } from 'date-fns'

interface StarViewerProps {
    id: string
    onClose: () => void
}

export default function StarViewer({ id, onClose }: StarViewerProps) {
    const [data, setData] = useState<any>(null)
    const [comments, setComments] = useState<any[]>([])
    const [commentText, setCommentText] = useState('')
    const [loading, setLoading] = useState(true)
    const [liking, setLiking] = useState(false)
    const [error, setError] = useState('')

    const getSessionId = () => {
        if (typeof window === 'undefined') return null
        return localStorage.getItem('echos_session_id')
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [msgRes, commRes] = await Promise.all([
                    fetch(`/api/messages/${id}`),
                    fetch(`/api/messages/${id}/comments`)
                ])
                const [msgData, commData] = await Promise.all([msgRes.json(), commRes.json()])
                if (msgData.error) throw new Error(msgData.error)
                if (commData.error) {
                    console.error('Comments error:', commData.error)
                    setComments([])
                } else {
                    setComments(Array.isArray(commData) ? commData : [])
                }
                setData(msgData)
            } catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [id])

    const handleLike = async () => {
        if (liking) return
        setLiking(true)
        try {
            const res = await fetch(`/api/messages/${id}/like`, {
                method: 'POST',
                headers: { 'x-session-id': getSessionId() || '' }
            })
            const result = await res.json()
            if (result.error) throw new Error(result.error)

            setData((prev: any) => ({
                ...prev,
                likes: result.liked ? (prev?.likes || 0) + 1 : Math.max(0, (prev?.likes || 0) - 1)
            }))
        } catch (err: any) {
            console.error('Like failed:', err)
        } finally {
            setLiking(false)
        }
    }

    const handleComment = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!commentText.trim()) return

        try {
            const res = await fetch(`/api/messages/${id}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: commentText,
                    sessionId: getSessionId()
                })
            })
            const newComment = await res.json()
            if (newComment.error) throw new Error(newComment.error)

            setComments(prev => [...prev, newComment])
            setCommentText('')
        } catch (err: any) {
            console.error('Comment failed:', err)
        }
    }

    if (loading) return <div className="p-8 text-center text-white/50 text-sm tracking-widest uppercase animate-pulse">Establishing Link...</div>
    if (error) return <div className="p-8 text-center text-red-400 text-sm">{error}</div>
    if (!data) return null

    const rawDate = data.deliveryDate || data.delivery_date
    const parsedDate = rawDate ? new Date(rawDate) : new Date()
    const formattedDate = !isNaN(parsedDate.getTime()) ? format(parsedDate, 'MMMM d, yyyy') : 'Cosmic Timestamp'

    return (
        <div className="flex flex-col h-[70vh] max-h-[550px] overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-start mb-4 shrink-0 border-b border-white/10 pb-3 pr-8">
                <div className="space-y-0.5">
                    <div className="text-xs font-light text-white/50 tracking-wider">
                        {formattedDate}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-light text-white tracking-wide">Echo Received</h2>
                </div>
            </div>

            {/* Content & Comments Wrapper */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-5 scrollbar-thin scrollbar-thumb-white/15">
                {/* Message Body */}
                <div className="bg-white/5 p-4 sm:p-5 rounded-xl border border-white/10">
                    <p className="text-base sm:text-lg leading-relaxed text-white/90 font-light whitespace-pre-wrap break-words">
                        {data.content}
                    </p>
                </div>

                {/* Interactions */}
                <div className="flex items-center gap-5 text-sm text-white/60">
                    <button
                        onClick={handleLike}
                        disabled={liking}
                        className={`flex items-center gap-2 transition-all hover:text-white ${liking ? 'opacity-50' : ''}`}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        <span className="font-light">{data.likes || 0}</span>
                    </button>

                    <div className="flex items-center gap-2 text-white/40">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                        <span className="font-light">{comments.length}</span>
                    </div>
                </div>

                {/* Comment List */}
                <div className="space-y-3">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-medium">Comments</h3>
                    {comments.length === 0 ? (
                        <p className="text-xs text-white/30 font-light italic">No echoes in response yet...</p>
                    ) : (
                        comments.map((comment: any) => {
                            const cDate = comment.created_at ? new Date(comment.created_at) : null
                            const cDateStr = cDate && !isNaN(cDate.getTime()) ? format(cDate, 'MMM d, h:mm a') : ''
                            return (
                                <div key={comment.id} className="pb-3 border-b border-white/5 space-y-1">
                                    <p className="text-xs sm:text-sm text-white/80 font-light break-words">{comment.content}</p>
                                    {cDateStr && (
                                        <p className="text-[9px] text-white/30 font-light tracking-widest uppercase">
                                            {cDateStr}
                                        </p>
                                    )}
                                </div>
                            )
                        })
                    )}
                </div>
            </div>

            {/* Comment Form - Footer sticky */}
            <form onSubmit={handleComment} className="mt-4 pt-3 border-t border-white/10 shrink-0">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Add your echo..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30 transition-all font-light"
                    />
                    <button
                        type="submit"
                        disabled={!commentText.trim()}
                        className="px-3 sm:px-4 py-2 bg-white text-black rounded-lg text-xs sm:text-sm font-light hover:bg-white/90 disabled:opacity-30 transition-all"
                    >
                        Send
                    </button>
                </div>
            </form>
        </div>
    )
}
