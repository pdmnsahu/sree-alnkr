// ============================================
// Fill these in with YOUR Supabase project values
// (Project Settings > API). The anon key is safe
// to expose in frontend code - RLS policies protect
// writes. NEVER put the service_role key here.
// ============================================
const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-KEY';

// URL where your Node backend (server.js) is running
const BACKEND_URL = 'https://sree-alnkr-backend.onrender.com';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
