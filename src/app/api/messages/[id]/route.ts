import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { getFallbackMessageById } from '@/lib/demoData';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('messages')
                .select('*')
                .eq('id', id)
                .single();

            if (!error && data) {
                return NextResponse.json({
                    id: data.id,
                    isLocked: false,
                    content: data.content,
                    deliveryDate: data.delivery_date,
                    likes: data.likes,
                    position: [data.position_x, data.position_y, data.position_z],
                    authorId: data.user_id
                });
            }
        } catch {
            // Fall back
        }
    }

    const fallback = getFallbackMessageById(id);
    if (fallback) {
        return NextResponse.json({
            id: fallback.id,
            isLocked: false,
            content: fallback.content,
            deliveryDate: fallback.delivery_date,
            likes: fallback.likes,
            position: [fallback.position_x, fallback.position_y, fallback.position_z],
            authorId: fallback.user_id
        });
    }

    return NextResponse.json({ error: 'Message not found' }, { status: 404 });
}
