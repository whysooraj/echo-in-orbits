import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { auth } from '@clerk/nextjs/server';
import { toggleFallbackLike } from '@/lib/demoData';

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

    const sessionId = req.headers.get('x-session-id') || 'anonymous';
    const user_identifier = userId || sessionId;

    if (supabase) {
        try {
            const { data: existingLike } = await supabase
                .from('likes')
                .select('id')
                .eq('message_id', message_id)
                .eq('user_identifier', user_identifier)
                .single();

            if (existingLike) {
                await supabase.from('likes').delete().eq('id', existingLike.id);
                await supabase.rpc('decrement_likes', { msg_id: message_id });
                return NextResponse.json({ liked: false });
            } else {
                await supabase.from('likes').insert({
                    message_id,
                    user_identifier
                });
                await supabase.rpc('increment_likes', { msg_id: message_id });
                return NextResponse.json({ liked: true });
            }
        } catch {
            // Fall through to in-memory toggle
        }
    }

    const result = toggleFallbackLike(message_id, user_identifier);
    return NextResponse.json(result);
}
