import { NextResponse } from 'next/server'
import { createSesigoSeoAdminClient } from '@/lib/sesigo-seo-admin'

// Public, cross-origin beacon endpoint consumed by sesigo-seo-widget.js
// (from arbitrary customer domains) and the hosted article page (same
// origin). Fire-and-forget: always resolves 200 so a tracking failure
// never surfaces as a visible error on someone else's website.
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

const EVENT_TYPES = ['impression', 'click', 'view'] as const
type EventType = (typeof EVENT_TYPES)[number]

function ok() {
  return NextResponse.json({ ok: true }, { headers: CORS_HEADERS })
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return ok()
  }

  const key = typeof body.key === 'string' ? body.key : ''
  const eventType = body.event_type as EventType
  const visitorId = typeof body.visitor_id === 'string' ? body.visitor_id.slice(0, 100) : null
  const postIds = Array.isArray(body.post_ids)
    ? body.post_ids.filter((id): id is string => typeof id === 'string')
    : typeof body.post_id === 'string'
      ? [body.post_id]
      : []

  if (!key || !EVENT_TYPES.includes(eventType) || postIds.length === 0) return ok()

  const supabase = createSesigoSeoAdminClient()

  const { data: site } = await supabase
    .from('sites')
    .select('id, status')
    .eq('api_key', key)
    .maybeSingle()

  if (!site || site.status !== 'active') return ok()

  // Only record events for posts that actually belong to this site —
  // stops a caller from spoofing events against another tenant's posts.
  const { data: ownPosts } = await supabase
    .from('generated_posts')
    .select('id')
    .eq('site_id', site.id)
    .in('id', postIds)

  const validIds = (ownPosts ?? []).map((p) => p.id as string)
  if (validIds.length === 0) return ok()

  const rows = validIds.map((post_id) => ({
    site_id: site.id,
    post_id,
    event_type: eventType,
    visitor_id: visitorId,
  }))

  await supabase.from('post_events').insert(rows)

  return ok()
}
