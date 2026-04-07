export const serverEnv = {
  groqApiKey: process.env.GROQ_API_KEY?.trim() || '',
  groqModel: process.env.GROQ_MODEL?.trim() || 'llama3-8b-8192',
  huggingFaceApiKey: process.env.HUGGINGFACE_API_TOKEN?.trim() || process.env.HUGGINGFACE_API_KEY?.trim() || '',
  huggingFaceSummaryModel: process.env.HUGGINGFACE_SUMMARY_MODEL?.trim() || 'facebook/bart-large-cnn',
  huggingFaceFlashcardModel: process.env.HUGGINGFACE_FLASHCARD_MODEL?.trim() || 'mistralai/Mistral-7B-Instruct-v0.3',
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '',
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || '',
};

export const hasBrowserSupabaseEnv = Boolean(serverEnv.supabaseUrl && serverEnv.supabaseAnonKey);
export const hasServerSupabaseEnv = Boolean(serverEnv.supabaseUrl && serverEnv.supabaseServiceRoleKey);
export const hasGroqEnv = Boolean(serverEnv.groqApiKey);
export const hasHuggingFaceEnv = Boolean(serverEnv.huggingFaceApiKey);
