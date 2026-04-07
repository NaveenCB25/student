import { NextResponse } from 'next/server';
import { createFlashcardDeck } from '@/lib/server/studyService';

export async function POST(request) {
  try {
    const { text, userId, noteId } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text content is required' }, { status: 400 });
    }

    const flashcards = await createFlashcardDeck({ text, userId, noteId });
    return NextResponse.json({ flashcards });
  } catch (error) {
    console.error('Flashcards Route Error:', error);
    return NextResponse.json({ error: 'Failed to generate flashcards' }, { status: 500 });
  }
}
