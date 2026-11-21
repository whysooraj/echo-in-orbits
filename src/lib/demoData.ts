import { generateStarPosition } from './utils'

export interface MessageRecord {
    id: string
    content: string
    category: string
    visibility: string
    user_id: string | null
    session_id: string | null
    delivery_date: string
    position_x: number
    position_y: number
    position_z: number
    likes: number
    created_at: string
}

export interface CommentRecord {
    id: string
    message_id: string
    content: string
    user_id: string | null
    session_id: string | null
    created_at: string
}

const SEED_MESSAGES: Record<string, string[]> = {
    hope: [
        "I hope to travel to every continent before I turn 40",
        "One day I'll write a book that changes someone's life",
        "I hope my children grow up in a world with clean energy",
        "I want to learn to play piano and perform at an open mic",
        "Hoping to start my own company and create jobs for others"
    ],
    regret: [
        "I wish I had called my grandmother more before she passed",
        "Should have taken that job offer in Tokyo when I was 25",
        "Regret not learning to play piano when I had the chance",
        "I wish I had been braver in pursuing my art career",
        "Should have told them how I felt before they moved away"
    ],
    advice: [
        "Future me: Remember to backup your code every day",
        "Don't forget the lessons from 2024 - growth comes from discomfort",
        "Always choose experiences over possessions",
        "Remember: It's okay to say no to things that drain you",
        "Keep investing early and often - compound interest is real"
    ],
    dream: [
        "I will build a company that employs 1000 people",
        "One day I'll perform at Carnegie Hall",
        "My dream is to create an AI that helps cure cancer",
        "I will sail around the world solo",
        "I dream of opening a chain of sustainable restaurants"
    ],
    gratitude: [
        "Thank you to everyone who believed in me when I didn't",
        "Grateful for the failures that taught me resilience",
        "Thankful for my partner who supports my wild ideas",
        "Grateful for the stranger who helped me when my car broke down",
        "Thank you to my mentor who saw potential in me"
    ]
}

// Generate in-memory fallback list
const inMemoryMessages: MessageRecord[] = []
const inMemoryComments: CommentRecord[] = []
const likedMap = new Map<string, Set<string>>()

let seeded = false
function ensureSeeded() {
    if (seeded) return
    seeded = true
    let idx = 0
    for (const [category, messages] of Object.entries(SEED_MESSAGES)) {
        messages.forEach((content, i) => {
            idx++
            const pos = generateStarPosition(category, i)
            const id = `echo-star-${idx}`
            inMemoryMessages.push({
                id,
                content,
                category,
                visibility: 'public',
                user_id: null,
                session_id: null,
                delivery_date: new Date(Date.now() + 7 * 86400000).toISOString(),
                position_x: pos.x,
                position_y: pos.y,
                position_z: pos.z,
                likes: Math.floor(Math.random() * 8) + 1,
                created_at: new Date(Date.now() - (idx * 3600000)).toISOString()
            })
        })
    }
}

ensureSeeded()

export function getFallbackMessages(): MessageRecord[] {
    ensureSeeded()
    return inMemoryMessages
}

export function getFallbackMessageById(id: string): MessageRecord | undefined {
    ensureSeeded()
    return inMemoryMessages.find(m => m.id === id)
}

export function addFallbackMessage(data: Omit<MessageRecord, 'id' | 'likes' | 'created_at'>): MessageRecord {
    ensureSeeded()
    const newMsg: MessageRecord = {
        ...data,
        id: `echo-star-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        likes: 0,
        created_at: new Date().toISOString()
    }
    inMemoryMessages.push(newMsg)
    return newMsg
}

export function toggleFallbackLike(messageId: string, userIdentifier: string): { liked: boolean } {
    ensureSeeded()
    if (!likedMap.has(messageId)) {
        likedMap.set(messageId, new Set())
    }
    const userLikes = likedMap.get(messageId)!
    const msg = inMemoryMessages.find(m => m.id === messageId)
    if (userLikes.has(userIdentifier)) {
        userLikes.delete(userIdentifier)
        if (msg) msg.likes = Math.max(0, msg.likes - 1)
        return { liked: false }
    } else {
        userLikes.add(userIdentifier)
        if (msg) msg.likes += 1
        return { liked: true }
    }
}

export function getFallbackComments(messageId: string): CommentRecord[] {
    return inMemoryComments.filter(c => c.message_id === messageId)
}

export function addFallbackComment(messageId: string, content: string, userId: string | null, sessionId: string | null): CommentRecord {
    const comment: CommentRecord = {
        id: `comment-${Date.now()}`,
        message_id: messageId,
        content,
        user_id: userId,
        session_id: sessionId,
        created_at: new Date().toISOString()
    }
    inMemoryComments.push(comment)
    return comment
}
