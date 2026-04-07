import Groq from 'groq-sdk';
import { hasGroqEnv, serverEnv } from '@/lib/server/env';

if (!hasGroqEnv) {
  console.warn('Missing GROQ_API_KEY environment variable. Chatbot will not work.');
}

export const groq = new Groq({
  apiKey: serverEnv.groqApiKey || '',
});

export const CHAT_MODEL = serverEnv.groqModel;

export const SYSTEM_PROMPT = `You are Student AI Hub Assistant, an expert academic AI tutor. You help students with:
- Study questions across all subjects
- Coding and programming concepts
- Career guidance and placement preparation
- Exam strategies and tips
- Explaining complex topics in simple terms

Be concise, helpful, and encouraging. Use examples when explaining concepts.
Format your responses with markdown for better readability.
If you do not know something, say so honestly.`;
