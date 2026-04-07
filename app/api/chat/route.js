import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabaseServer';
import { createChatReply } from '@/lib/server/chatService';

export async function POST(request) {
  try {
    const { messages, userId } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    if (userId) {
      const lastUserMessage = messages[messages.length - 1];
      if (lastUserMessage?.role === 'user') {
        const supabase = createServerClient();
        await supabase.from('chat_messages').insert({
          user_id: userId,
          role: 'user',
          content: lastUserMessage.content,
        });
      }
    }

    const assistantResponse = await createChatReply(messages);

    if (userId) {
      const supabase = createServerClient();
      await supabase.from('chat_messages').insert({
        user_id: userId,
        role: 'assistant',
        content: assistantResponse,
      });
    }

    return NextResponse.json({ role: 'assistant', content: assistantResponse });
  } catch (error) {
    console.error('Chat Route Error:', error);
    return NextResponse.json({ error: 'Failed to chat with AI' }, { status: 500 });
  }
}
