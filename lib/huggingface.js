import { HfInference } from '@huggingface/inference';
import { hasHuggingFaceEnv, serverEnv } from '@/lib/server/env';

if (!hasHuggingFaceEnv) {
  console.warn('Missing Hugging Face environment variable. AI features (flashcards, summarizer) will not work.');
}

export const hf = new HfInference(serverEnv.huggingFaceApiKey || '');
export const SUMMARIZATION_MODEL = serverEnv.huggingFaceSummaryModel;
export const TEXT_GENERATION_MODEL = serverEnv.huggingFaceFlashcardModel;

export async function summarizeText(text) {
  const truncatedText = text.length > 1024 ? text.slice(0, 1024) : text;

  try {
    const result = await hf.summarization({
      model: SUMMARIZATION_MODEL,
      inputs: truncatedText,
      parameters: {
        max_length: 250,
        min_length: 50,
        do_sample: false,
      },
    });

    return result.summary_text;
  } catch (error) {
    console.error('Summarization error:', error);
    throw new Error('Failed to summarize text. Please try again.');
  }
}

export async function generateFlashcards(text) {
  const truncatedText = text.length > 1500 ? text.slice(0, 1500) : text;
  const prompt = `<s>[INST] Based on the following study material, generate exactly 5 flashcards in JSON format. Each flashcard must have a "question" and "answer" field. Only output the JSON array.

Study material:
${truncatedText}

Output format:
[{"question": "...", "answer": "..."}]
[/INST]`;

  try {
    const result = await hf.textGeneration({
      model: TEXT_GENERATION_MODEL,
      inputs: prompt,
      parameters: {
        max_new_tokens: 800,
        temperature: 0.7,
        return_full_text: false,
      },
    });

    const responseText = result.generated_text;
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const flashcards = JSON.parse(jsonMatch[0]);
      return flashcards.filter((card) => card.question && card.answer);
    }

    return generateFallbackFlashcards(truncatedText);
  } catch (error) {
    console.error('Flashcard generation error:', error);
    return generateFallbackFlashcards(truncatedText);
  }
}

function generateFallbackFlashcards(text) {
  const sentences = text.split(/[.!?]+/).filter((sentence) => sentence.trim().length > 20);
  const flashcards = [];

  for (let index = 0; index < Math.min(sentences.length, 5); index += 1) {
    const sentence = sentences[index].trim();
    const words = sentence.split(' ');

    if (words.length > 5) {
      flashcards.push({
        question: `What is the significance of: "${sentence.slice(0, 80)}..."?`,
        answer: sentence,
      });
    }
  }

  return flashcards.length > 0
    ? flashcards
    : [{ question: 'No flashcards could be generated', answer: 'Please try with different or longer study material.' }];
}
