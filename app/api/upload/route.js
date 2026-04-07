import { NextResponse } from 'next/server';
import { uploadStudyNote } from '@/lib/server/studyService';

export async function POST(request) {
  try {
    const result = await uploadStudyNote(await request.formData());
    return NextResponse.json(result);
  } catch (error) {
    console.error('Upload Route Error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
