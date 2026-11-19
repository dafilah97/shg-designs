/**
 * Multi-tenant content run for the Sesigo SEO product: for every active
 * site, writes one new SEO post with Gemini and publishes it straight to
 * that site's `generated_posts` rows via the Supabase service role key
 * (bypasses RLS).
 *
 * Each post is deliberately assigned to whichever of the site's
 * content_pillars has the fewest published posts so far — pillar coverage
 * stays balanced instead of the AI drifting toward whatever topic is
 * easiest, which is what "strategic fit" actually means here: every post
 * traceable to a pillar, and pillars kept in rough balance over time.
 *
 * Run manually with `npm run generate-sesigo-seo-posts`, or on a schedule
 * by a cloud cron routine / GitHub Actions workflow with GEMINI_API_KEY,
 * SUPABASE_SERVICE_ROLE_KEY, and NEXT_PUBLIC_SUPABASE_URL set as real
 * environment variables.
 *
 * (Distinct from scripts/generate-blog-post.ts, which generates content
 * for SHG Designs' own blog_posts table — this one is multi-tenant, for
 * every Sesigo SEO customer's sites/generated_posts rows.)
 *
 * Note: writes one post per site per run regardless of plan tier. A
 * higher-frequency plan (e.g. Pro's 3/week) should run this script more
 * often via the scheduler rather than generating multiple posts per run.
 */
import fs from 'fs'
import path from 'path'
import { PostgrestClient } from '@supabase/postgrest-js'
import { generateJson } from '../lib/gemini'

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i)
    if (!match) continue
    const [, key, rawValue] = match
    if (process.env[key]) continue
    process.env[key] = rawValue.replace(/^["']|["']$/g, '')
  }
}
loadEnvLocal()

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const GEMINI_API_KEY = process.env.GEMINI_API_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY || !GEMINI_API_KEY) {
  console.error(
    'Missing required env vars. Need NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, GEMINI_API_KEY.'
  )
  process.exit(1)
}

type PostResult = {
  title: string
  slug: string
  description: string
  category: string
  seo_keywords: string[]
  content_html: string
}

const POST_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'SEO-friendly headline, under 70 characters' },
    slug: { type: 'string', description: 'URL slug: lowercase, hyphen-separated, no special characters, derived from the title' },
    description: { type: 'string', description: 'Meta description / intro summary, 140-160 characters' },
    category: { type: 'string', description: 'A short, natural category label for this article' },
    seo_keywords: { type: 'array', items: { type: 'string' }, description: '4-8 target search phrases this post is optimized for' },
    content_html: {
      type: 'string',
      description:
        'The full article body as semantic HTML fragments only: <section><h2>...</h2><p>...</p></section> repeated ' +
        'for each section, plus <ul>/<ol>/<li> where useful and <strong>/<em> for emphasis. No <html>, <head>, <body>, ' +
        'inline styles, class attributes, <script>, or <style> tags. 700-1100 words across 4-6 sections. End with a ' +
        'section that gives the reader a clear, low-pressure next step relevant to the business.',
    },
  },
  required: ['title', 'slug', 'description', 'category', 'seo_keywords', 'content_html'],
}

type Site = {
  id: string
  name: string
  business_description: string
  target_audience: string
  keywords: string[]
  content_pillars: string[]
}

// PostgrestClient directly rather than @supabase/supabase-js's
// createClient() — see lib/sesigo-seo-admin.ts for why (Realtime client
// construction requires native WebSocket, absent on Node < 22).
const supabase = new PostgrestClient(`${SUPABASE_URL}/rest/v1`, {
  headers: {
    apikey: SERVICE_ROLE_KEY,
    Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
  },
})

function stripUnsafeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, '')
    .replace(/\sclass\s*=\s*(".*?"|'.*?')/gi, '')
    .replace(/javascript:/gi, '')
}

function pickWeakestPillar(pillars: string[], existingPosts: { pillar: string | null }[]): string | null {
  if (pillars.length === 0) return null
  const counts = new Map(pillars.map((p) => [p, 0]))
  for (const post of existingPosts) {
    if (post.pillar && counts.has(post.pillar)) counts.set(post.pillar, (counts.get(post.pillar) ?? 0) + 1)
  }
  return Array.from(counts.entries()).sort((a, b) => a[1] - b[1])[0][0]
}

async function generateForSite(site: Site): Promise<boolean> {
  const { data: existingPosts } = await supabase
    .from('generated_posts')
    .select('title, slug, pillar')
    .eq('site_id', site.id)
    .order('created_at', { ascending: false })
    .limit(30)

  const posts = existingPosts ?? []
  const targetPillar = pickWeakestPillar(site.content_pillars, posts)

  const systemInstruction = `You are the SEO content writer for "${site.name}". Business: ${site.business_description}
Target audience: ${site.target_audience || 'not specified'}
Target keywords to draw from: ${site.keywords.join(', ') || 'not specified'}
${targetPillar ? `This article MUST serve the content pillar: "${targetPillar}" — pick a specific, realistic search query within that pillar that this audience would type into Google.` : 'Pick a specific, realistic search query this audience would type into Google.'}

Do NOT repeat these already-covered topics:
${posts.length ? posts.map((p) => `- ${p.title} (${p.slug})`).join('\n') : '(none yet)'}

Tone: direct, practical, written like a knowledgeable person in this specific industry — no generic filler, no hype. Return only JSON matching the requested schema.`

  let post: PostResult
  try {
    post = await generateJson<PostResult>({
      systemInstruction,
      prompt: 'Generate the next SEO article now.',
      schema: POST_SCHEMA,
    })
  } catch (err) {
    console.error(`[${site.name}] Model did not return usable output:`, err)
    return false
  }

  let slug = post.slug.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const { data: existingSlug } = await supabase
    .from('generated_posts')
    .select('id')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .maybeSingle()
  if (existingSlug) slug = `${slug}-${Date.now().toString(36)}`

  const { error } = await supabase.from('generated_posts').insert([{
    site_id: site.id,
    slug,
    title: post.title,
    description: post.description,
    category: post.category,
    pillar: targetPillar,
    content_html: stripUnsafeHtml(post.content_html),
    seo_keywords: post.seo_keywords,
    status: 'published',
    source: 'ai',
    published_at: new Date().toISOString(),
  }])

  if (error) {
    console.error(`[${site.name}] Failed to insert post:`, error.message)
    return false
  }

  console.log(`[${site.name}] Published: "${post.title}" (pillar: ${targetPillar ?? 'none'})`)
  return true
}

async function main() {
  const { data: sites, error } = await supabase
    .from('sites')
    .select('id, name, business_description, target_audience, keywords, content_pillars')
    .eq('status', 'active')

  if (error) {
    console.error('Failed to fetch sites:', error.message)
    process.exit(1)
  }

  if (!sites || sites.length === 0) {
    console.log('No active Sesigo SEO sites to generate content for.')
    return
  }

  console.log(`Generating posts for ${sites.length} active site(s)...`)

  // Sequential, not parallel — keeps API rate limits predictable and
  // per-site failures isolated (one bad site doesn't abort the batch).
  const failed: string[] = []
  for (const site of sites as Site[]) {
    try {
      if (!(await generateForSite(site))) failed.push(site.name)
    } catch (err) {
      console.error(`[${site.name}] Unexpected error:`, err)
      failed.push(site.name)
    }
  }

  // Fail the run (red in GitHub Actions) if any site got no post, so
  // silent content gaps show up instead of hiding behind a green check.
  if (failed.length) {
    console.error(`No post generated for ${failed.length}/${sites.length} site(s): ${failed.join(', ')}`)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
