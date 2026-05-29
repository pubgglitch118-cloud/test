// supabase-config.js — Uses LOCAL bundle instead of CDN
// The bundle is loaded via <script> tag BEFORE this module runs
// It creates window.supabase.createClient

const { createClient } = window.supabase || {};

const SUPABASE_URL = 'https://qndyofwwsyoteslhckrq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFuZHlvZnd3c3lvdGVzbGhja3JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMTYwMjMsImV4cCI6MjA5NDY5MjAyM30.u4aqHD-vXQrezVkHG2YGh4G_BKIHNNtLDc641u2oPzk';

let supabaseClient;

if (createClient) {
  supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce'
    }
  });
} else {
  console.warn('Supabase bundle not loaded. Using mock client.');
  // Mock client so imports don't crash
  supabaseClient = {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
      signInWithPassword: async () => ({ data: null, error: { message: 'Supabase not available' } }),
      signUp: async () => ({ data: null, error: { message: 'Supabase not available' } }),
      signInWithOAuth: async () => ({ error: { message: 'Supabase not available' } }),
      signOut: async () => ({}),
      resetPasswordForEmail: async () => ({ error: null }),
      updateUser: async () => ({ error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      exchangeCodeForSession: async () => ({})
    },
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }), limit: () => ({ maybeSingle: async () => ({ data: null, error: null }) }), order: () => ({ limit: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) }), order: () => ({ limit: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) }),
      insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
      update: () => ({ eq: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }) }),
      upsert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
      delete: () => ({ eq: async () => ({}) })
    }),
    storage: { from: () => ({ upload: async () => ({ error: null }), createSignedUrl: async () => ({ data: null, error: null }) }) },
    channel: () => ({ on: () => ({ subscribe: () => ({}) }), subscribe: () => ({}) }),
    removeChannel: () => {},
    removeAllChannels: () => {}
  };
}

const supabase = supabaseClient;

export { supabase, SUPABASE_URL, SUPABASE_ANON_KEY };
