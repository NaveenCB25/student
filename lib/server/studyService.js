import pdfParse from 'pdf-parse';
import { summarizeText, generateFlashcards } from '@/lib/huggingface';
import { createServerClient } from '@/lib/supabaseServer';
import { hasServerSupabaseEnv } from './env';

export async function createSummary(text) {
  const summary = await summarizeText(text);
  const sentences = summary.split(/[.!?]+/).filter((sentence) => sentence.trim().length > 10);
  const bullets = sentences.slice(0, 5).map((sentence) => `${sentence.trim()}.`);

  return {
    summary,
    bullets: bullets.length > 0 ? bullets : [summary],
  };
}

export async function createFlashcardDeck({ text, userId, noteId }) {
  const flashcards = await generateFlashcards(text);

  if (userId && noteId && flashcards.length > 0 && hasServerSupabaseEnv) {
    const supabase = createServerClient();
    const { error } = await supabase.from('flashcards').insert(
      flashcards.map((card) => ({
        user_id: userId,
        note_id: noteId,
        question: card.question,
        answer: card.answer,
      }))
    );

    if (error) {
      console.error('Save Flashcards Error:', error);
    }
  }

  return flashcards;
}

export async function uploadStudyNote(formData) {
  if (!hasServerSupabaseEnv) {
    throw new Error('Supabase environment variables are missing. Configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
  }

  const file = formData.get('file');
  const userId = formData.get('userId');

  if (!file || !userId) {
    throw new Error('File and userId are required');
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  let extractedText = '';
  try {
    const pdfData = await pdfParse(buffer);
    extractedText = pdfData.text;
  } catch (error) {
    console.error('PDF Parse Error:', error);
    throw new Error('Failed to parse PDF content');
  }

  const supabase = createServerClient();
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).slice(2, 15)}_${Date.now()}.${fileExt}`;
  const filePath = `${userId}/${fileName}`;

  const { error: uploadError } = await supabase.storage.from('notes').upload(filePath, buffer, {
    contentType: file.type,
  });

  if (uploadError) {
    console.error('Storage Upload Error:', uploadError);
    throw new Error('Failed to upload to storage');
  }

  const { data: { publicUrl } } = supabase.storage.from('notes').getPublicUrl(filePath);
  const { data: noteData, error: dbError } = await supabase.from('notes').insert({
    user_id: userId,
    file_name: file.name,
    file_url: publicUrl,
    storage_path: filePath,
    file_size: file.size,
    extracted_text: extractedText,
  }).select().single();

  if (dbError) {
    console.error('Database Insert Error:', dbError);
    throw new Error('Failed to save metadata');
  }

  return {
    success: true,
    noteId: noteData.id,
    fileUrl: publicUrl,
    extractedText,
  };
}
