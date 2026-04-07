import { groq, CHAT_MODEL, SYSTEM_PROMPT } from '@/lib/groqClient';

/**
 * @param {import('@/types/study').ChatMessage[]} messages
 */
export async function createChatReply(messages) {
  const completion = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map((message) => ({ role: message.role, content: message.content })),
    ],
    model: CHAT_MODEL,
    temperature: 0.5,
    max_tokens: 1024,
    stream: false,
  });

  return completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
}
