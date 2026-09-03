import { NextResponse } from 'next/server'
import { createSesigoSeoAdminClient } from '@/lib/sesigo-seo-admin'

// Public, cross-origin API consumed by sesigo-seo-widget.js from arbitrary
// customer domains. Trust boundary: looks up exactly one tenant by
// api_key via the service-role client (bypasses RLS by design) and
// returns only publish-safe fields — never business_description,
// owner_id, etc.
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const apiKey = searchParams.get('key')

  if (!apiKey) {
    return NextResponse.json({ error: 'Missing key' }, { status: 400, headers: CORS_HEADERS })
  }

  const supabase = createSesigoSeoAdminClient()

  const { data: site } = await supabase
    .from('sites')
    .select('id, status')
    .eq('api_key', apiKey)
    .maybeSingle()

  if (!site || site.status !== 'active') {
    return NextResponse.json({ posts: [] }, { headers: CORS_HEADERS })
  }

  const { data: posts, error } = await supabase
    .from('generated_posts')
    .select('id, slug, title, description, category, content_html, published_at')
    .eq('site_id', site.id)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(50)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500, headers: CORS_HEADERS })
  }

  return NextResponse.json({ posts: posts ?? [] }, { headers: CORS_HEADERS })
}
