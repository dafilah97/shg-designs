import { createClient as createSupabaseClient } from '@supabase/supabase-js'

// Read-only client for public, unauthenticated server-side reads
// (blog listing, blog post pages, sitemap). Does not depend on
// next/headers cookies, so it's safe to use in sitemap.ts and other
// non-request-scoped contexts.
export function createClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
