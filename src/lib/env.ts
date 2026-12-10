export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

/**
 * Supabase mendukung dua format key:
 * - `anon` key (JWT lama, NEXT_PUBLIC_SUPABASE_ANON_KEY)
 * - `publishable` key (format baru, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
 * Keduanya aman di browser selama RLS aktif.
 */
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "";

/** Demo mode aktif kalau kredensial Supabase belum diisi. */
export const isSupabaseConfigured =
  supabaseUrl.length > 0 && supabaseKey.length > 0;
