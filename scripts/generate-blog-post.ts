/**
 * Generates one SEO blog post with Claude and publishes it straight to the
 * `blog_posts` table via the Supabase service role key (bypasses RLS).
 * Run manually with `npm run generate-blog`, or on a schedule by a cloud
 * cron routine that has ANTHROPIC_API_KEY / SUPABASE_SERVICE_ROLE_KEY /
 * NEXT_PUBLIC_SUPABASE_URL set as real environment variables.
 */
import fs from 'fs'
import path from 'path'
import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { PostgrestClient } from '@supabase/postgrest-js'
import { blogPosts as staticBlogPosts } from '../lib/blog'
import { CONTENT_PILLARS } from '../lib/content-strategy'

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
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY || !ANTHROPIC_API_KEY) {
  console.error(
    'Missing required env vars. Need NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ANTHROPIC_API_KEY.'
  )
  process.exit(1)
}

const CATEGORIES = ['Pricing', 'Payments', 'Domains', 'Web Design', 'Marketing', 'Business Tips'] as const

const BlogPostSchema = z.object({
  title: z.string().describe('SEO-friendly headline, under 70 characters'),
  slug: z
    .string()
    .describe('URL slug: lowercase, hyphen-separated, no special characters, derived from the title'),
  description: z
    .string()
    .describe('Meta description / intro summary, 140-160 characters, written to earn a click from a Google search result'),
  category: z.enum(CATEGORIES),
  seo_keywords: z.array(z.string()).describe('4-8 target search phrases this post is optimized for'),
  content_html: z
    .string()
    .describe(
      'The full article body as semantic HTML fragments only: <section><h2>...</h2><p>...</p></section> repeated ' +
      'for each section, plus <ul>/<ol>/<li> where useful and <strong>/<em> for emphasis. No <html>, <head>, <body>, ' +
      'inline styles, class attributes, <script>, or <style> tags. 800-1200 words across 4-6 sections. End with a ' +
      'section that nudges the reader toward requesting a quote from SHG Designs.'
    ),
})

// Plain PostgREST client instead of the full supabase-js createClient()
// deliberately — supabase-js unconditionally spins up a Realtime client on
// construction, which requires a native WebSocket global (Node 22+) and
// throws immediately on older Node (e.g. the Node 20 GitHub Actions
// runner). This script only ever does REST calls, so PostgrestClient
// (a supabase-js dependency, used directly) does the same job without
// that constraint on any Node version.
const supabase = new PostgrestClient(`${SUPABASE_URL}/rest/v1`, {
  headers: {
    apikey: SERVICE_ROLE_KEY,
    Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
  },
})
const anthropic = new Anthropic({ apiKey: ANTHROPIC_API_KEY })

function stripUnsafeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, '')
    .replace(/\sclass\s*=\s*(".*?"|'.*?')/gi, '')
    .replace(/javascript:/gi, '')
}

async function slugExists(slug: string): Promise<boolean> {
  const { data } = await supabase.from('blog_posts').select('id').eq('slug', slug).maybeSingle()
  return !!data
}

function pickWeakestPillar(existingPosts: { pillar: string | null }[]): string {
  const counts = new Map<string, number>(CONTENT_PILLARS.map((p) => [p, 0]))
  for (const post of existingPosts) {
    if (post.pillar && counts.has(post.pillar)) counts.set(post.pillar, (counts.get(post.pillar) ?? 0) + 1)
  }
  return Array.from(counts.entries()).sort((a, b) => a[1] - b[1])[0][0]
}

async function main() {
  const { data: existingAiPosts } = await supabase
    .from('blog_posts')
    .select('title, slug, pillar')
    .order('created_at', { ascending: false })
    .limit(50)

  const posts = existingAiPosts ?? []
  const targetPillar = pickWeakestPillar(posts)

  const coveredTopics = [
    ...staticBlogPosts.map((p) => `${p.title} (${p.slug})`),
    ...posts.map((p) => `${p.title} (${p.slug})`),
  ]

  const systemPrompt = `You are the SEO content writer for SHG Designs, a Gaborone, Botswana web design and digital \
infrastructure agency (a Sesigo Hive Group brand). They build websites, e-commerce stores, and booking sites for \
Botswana businesses, and bundle in domain registration, business email, and payment gateway integration — including \
local payment methods like Orange Money and Smega, not just cards.

Audience: small and medium Botswana business owners (retailers, restaurants, service providers, professionals) who \
are not technical and are deciding whether/how to get online. Tone: direct, practical, no fluff or hype, similar to \
a knowledgeable local consultant. Prices are in Botswana Pula (BWP/P).

This article MUST serve the content pillar: "${targetPillar}" — pick a specific, realistic search query within that \
pillar that this audience would type into Google.

Write one new blog post. Pick a topic that is NOT already covered by these existing posts:
${coveredTopics.map((t) => `- ${t}`).join('\n')}

Return only the structured fields requested — no extra commentary.`

  const response = await anthropic.messages.parse({
    model: 'claude-opus-5',
    max_tokens: 8000,
    output_config: {
      effort: 'high',
      format: zodOutputFormat(BlogPostSchema),
    },
    system: systemPrompt,
    messages: [
      { role: 'user', content: 'Generate the next SEO blog post now.' },
    ],
  })

  const post = response.parsed_output
  if (!post) {
    console.error('Model did not return parseable output. stop_reason:', response.stop_reason)
    process.exit(1)
  }

  let slug = post.slug.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  if (await slugExists(slug)) {
    slug = `${slug}-${Date.now().toString(36)}`
  }

  const { data: inserted, error } = await supabase
    .from('blog_posts')
    .insert([{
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
    .select()
    .single()

  if (error) {
    console.error('Failed to insert blog post:', error.message)
    process.exit(1)
  }

  console.log(`Published: "${inserted.title}" (pillar: ${targetPillar}) -> /blog/${inserted.slug}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
