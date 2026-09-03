import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { generateContentPillars } from '@/lib/sesigo-seo-pillars'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('sites')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { name, domain, business_description, target_audience, keywords } = body

  if (!name || !business_description) {
    return NextResponse.json({ error: 'Business name and description are required' }, { status: 400 })
  }

  const cleanKeywords = Array.isArray(keywords) ? keywords : []
  const cleanAudience = target_audience ? String(target_audience).trim() : ''

  // Derive the site's strategic content pillars once, up front. If this
  // fails (bad/missing API key, transient error) we still create the site
  // — content_pillars defaults to '{}' and the generator falls back to
  // picking topics without pillar tagging rather than blocking signup.
  let contentPillars: string[] = []
  try {
    contentPillars = await generateContentPillars({
      businessDescription: String(business_description).trim(),
      targetAudience: cleanAudience,
      keywords: cleanKeywords,
    })
  } catch (err) {
    console.error('Failed to generate content pillars:', err)
  }

  const { data, error } = await supabase
    .from('sites')
    .insert([{
      owner_id: user.id,
      name: String(name).trim(),
      domain: domain ? String(domain).trim() : null,
      business_description: String(business_description).trim(),
      target_audience: cleanAudience,
      keywords: cleanKeywords,
      content_pillars: contentPillars,
    }])
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
