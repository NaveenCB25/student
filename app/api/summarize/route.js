import { NextResponse } from 'next/server';
import { createSummary } from '@/lib/server/studyService';

export async function POST(request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text content is required' }, { status: 400 });
    }

    return NextResponse.json(await createSummary(text));
  } catch (error) {
    console.error('Summarize Route Error:', error);
    return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 });
  }
}
