import { PostgrestClient } from '@supabase/postgrest-js'

/**
 * Service-role PostgREST client for the Sesigo SEO product area — bypasses
 * RLS entirely. Server-only. Never import into a Client Component or
 * expose SUPABASE_SERVICE_ROLE_KEY to the browser.
 *
 * Uses PostgrestClient directly rather than @supabase/supabase-js's
 * createClient() deliberately: createClient() unconditionally constructs
 * a Realtime client, which requires a native WebSocket global (Node 22+)
 * and throws on older Node — a real risk in serverless/CI runtimes we
 * don't control the Node version of. This only ever does REST calls, so
 * PostgrestClient (a supabase-js dependency, used directly) does the same
 * job without that constraint.
 *
 * Used by: the public widget API (looks up a site by api_key across all
 * tenants) and the hosted post pages.
 */
export function createSesigoSeoAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceRoleKey) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  }
  return new PostgrestClient(`${url}/rest/v1`, {
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
  })
}
