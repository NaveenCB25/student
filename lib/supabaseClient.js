import { createClient } from '@supabase/supabase-js';
import { hasBrowserSupabaseEnv, serverEnv } from '@/lib/server/env';

function createMockResult(overrides = {}) {
  return Promise.resolve({ data: [], error: null, count: 0, ...overrides });
}

function createMockQueryBuilder() {
  const builder = {
    select() { return builder; },
    eq() { return builder; },
    order() { return builder; },
    limit() { return createMockResult(); },
    insert() { return builder; },
    single() { return createMockResult({ data: null }); },
    then(resolve, reject) { return createMockResult().then(resolve, reject); },
  };

  return builder;
}

function createMockSupabaseClient() {
  return {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signUp: async () => ({ data: null, error: new Error('Supabase environment variables are missing.') }),
      signInWithPassword: async () => ({ data: null, error: new Error('Supabase environment variables are missing.') }),
      signOut: async () => ({ error: null }),
    },
    from() {
      return createMockQueryBuilder();
    },
  };
}

if (!hasBrowserSupabaseEnv) {
  console.warn('Missing Supabase environment variables. Auth and database features will not work until .env is completed.');
}

export const supabase = hasBrowserSupabaseEnv
  ? createClient(serverEnv.supabaseUrl, serverEnv.supabaseAnonKey)
  : createMockSupabaseClient();
