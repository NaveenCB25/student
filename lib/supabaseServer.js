import { createClient } from '@supabase/supabase-js';
import { hasServerSupabaseEnv, serverEnv } from '@/lib/server/env';

function createStubResult(overrides = {}) {
  return Promise.resolve({ data: null, error: null, ...overrides });
}

function createStubQueryBuilder() {
  const builder = {
    select() { return builder; },
    eq() { return builder; },
    order() { return builder; },
    limit() { return createStubResult({ data: [] }); },
    insert() { return builder; },
    single() { return createStubResult(); },
    then(resolve, reject) { return createStubResult({ data: [] }).then(resolve, reject); },
  };

  return builder;
}

export function createServerClient() {
  if (!hasServerSupabaseEnv) {
    return {
      from() {
        return createStubQueryBuilder();
      },
      auth: { getSession: async () => ({ data: { session: null }, error: null }) },
      storage: {
        from() {
          return {
            upload: async () => ({ data: null, error: new Error('Supabase environment variables are missing.') }),
            getPublicUrl: () => ({ data: { publicUrl: '' } }),
          };
        },
      },
    };
  }

  return createClient(serverEnv.supabaseUrl, serverEnv.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
