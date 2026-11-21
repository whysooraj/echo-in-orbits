import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { generateStarPosition, getCategoryColor, generateStarBrightness } from '@/lib/utils';
import { auth } from '@clerk/nextjs/server';
import { getFallbackMessages, addFallbackMessage } from '@/lib/demoData';

export async function GET(req: NextRequest) {
    let userId: string | null = null;
    try {
        const authData = await auth();
        userId = authData.userId;
    } catch {
        // Auth optional
    }

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('sessionId');

    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('messages')
                .select('id, position_x, position_y, position_z, delivery_date, likes, visibility, category, user_id, session_id');

            if (!error && Array.isArray(data) && data.length > 0) {
                const stars = data.map((msg: any) => {
                    const isOwner =
                        (userId && msg.user_id === userId) ||
                        (sessionId && msg.session_id === sessionId);

                    if (msg.visibility === 'private' && !isOwner) {
                        return {
                            id: msg.id,
                            position: [msg.position_x, msg.position_y, msg.position_z],
                            isLocked: true,
                            likes: msg.likes || 0,
                            category: msg.category
                        };
                    }

                    return {
                        id: msg.id,
                        position: [msg.position_x, msg.position_y, msg.position_z],
                        isLocked: false,
                        likes: msg.likes || 0,
                        category: msg.category
                    };
                });
                return NextResponse.json(stars);
            }
        } catch {
            // Fall through to fallback
        }
    }

    // Graceful fallback for offline/paused database
    const fallbackList = getFallbackMessages();
    const stars = fallbackList.map((msg) => {
        const isOwner =
            (userId && msg.user_id === userId) ||
            (sessionId && msg.session_id === sessionId);

        if (msg.visibility === 'private' && !isOwner) {
            return {
                id: msg.id,
                position: [msg.position_x, msg.position_y, msg.position_z],
                isLocked: true,
                likes: msg.likes || 0,
                category: msg.category
            };
        }

        return {
            id: msg.id,
            position: [msg.position_x, msg.position_y, msg.position_z],
            isLocked: false,
            likes: msg.likes || 0,
            category: msg.category
        };
    });

    return NextResponse.json(stars);
}

export async function POST(req: NextRequest) {
    let userId: string | null = null;
    try {
        const authData = await auth();
        userId = authData.userId;
    } catch {
        // Optional
    }

    try {
        const body = await req.json();
        const { content, category, visibility, deliveryDate, sessionId } = body;

        // Validation
        if (!content || content.length < 10 || content.length > 500) {
            return NextResponse.json({ error: 'Content must be 10-500 characters' }, { status: 400 });
        }

        if (!['hope', 'regret', 'advice', 'dream', 'gratitude'].includes(category)) {
            return NextResponse.json({ error: 'Invalid category' }, { status: 400 });
        }

        // Private messages require authentication OR session
        if (visibility === 'private' && !userId && !sessionId) {
            return NextResponse.json(
                { error: 'Authentication required for private messages' },
                { status: 401 }
            );
        }

        let index = Math.floor(Math.random() * 20);

        if (supabase) {
            try {
                const { count } = await supabase
                    .from('messages')
                    .select('*', { count: 'exact', head: true })
                    .eq('category', category);
                if (typeof count === 'number') index = count;

                const position = generateStarPosition(category, index);

                const { data, error } = await supabase
                    .from('messages')
                    .insert({
                        user_id: userId || null,
                        session_id: sessionId || null,
                        content,
                        category,
                        visibility: visibility || 'public',
                        delivery_date: deliveryDate ? new Date(deliveryDate).toISOString() : null,
                        position_x: position.x,
                        position_y: position.y,
                        position_z: position.z
                    })
                    .select()
                    .single();

                if (!error && data) {
                    return NextResponse.json(data, { status: 201 });
                }
            } catch {
                // Fall back to in-memory store
            }
        }

        const position = generateStarPosition(category, index);
        const record = addFallbackMessage({
            user_id: userId || null,
            session_id: sessionId || null,
            content,
            category,
            visibility: visibility || 'public',
            delivery_date: deliveryDate ? new Date(deliveryDate).toISOString() : new Date().toISOString(),
            position_x: position.x,
            position_y: position.y,
            position_z: position.z
        });

        return NextResponse.json(record, { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
