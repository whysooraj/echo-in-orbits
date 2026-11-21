import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { auth } from '@clerk/nextjs/server';
import { getFallbackComments, addFallbackComment } from '@/lib/demoData';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id: message_id } = await params;

    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('comments')
                .select('*')
                .eq('message_id', message_id)
                .order('created_at', { ascending: true });

            if (!error && Array.isArray(data)) {
                return NextResponse.json(data);
            }
        } catch {
            // Fall through
        }
    }

    const comments = getFallbackComments(message_id);
    return NextResponse.json(comments);
}

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id: message_id } = await params;
    let userId: string | null = null;
    try {
        const authData = await auth();
        userId = authData.userId;
    } catch {
        // Optional
    }

    try {
        const body = await req.json();
        const { content, sessionId } = body;

        if (!content || content.trim().length === 0) {
            return NextResponse.json({ error: 'Comment content required' }, { status: 400 });
        }

        if (supabase) {
            try {
                const { data, error } = await supabase
                    .from('comments')
                    .insert({
                        message_id,
                        user_id: userId || null,
                        session_id: sessionId || null,
                        content: content.trim()
                    })
                    .select()
                    .single();

                if (!error && data) {
                    return NextResponse.json(data);
                }
            } catch {
                // Fall through
            }
        }

        const newComment = addFallbackComment(message_id, content.trim(), userId, sessionId || null);
        return NextResponse.json(newComment);
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
