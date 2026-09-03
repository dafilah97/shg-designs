import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'

const PillarsSchema = z.object({
  pillars: z
    .array(z.string())
    .min(3)
    .max(6)
    .describe('3-6 short content pillar names (2-5 words each), e.g. "Pricing & Value", "Local Trust & Credibility"'),
})

/**
 * Derives a small set of strategic content pillars for a Sesigo SEO
 * customer's business, run once when they add a site. Every AI-generated
 * post is later tagged with one of these pillars, so content stays
 * anchored to an actual documented strategy instead of drifting into
 * random topics.
 *
 * (Distinct from lib/content-strategy.ts, which is SHG Designs' own fixed
 * pillar list for its own blog_posts table — this one is per-customer,
 * derived dynamically for the sites/generated_posts tables.)
 */
export async function generateContentPillars(input: {
  businessDescription: string
  targetAudience: string
  keywords: string[]
}): Promise<string[]> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('Missing ANTHROPIC_API_KEY')

  const anthropic = new Anthropic({ apiKey })

  const response = await anthropic.messages.parse({
    model: 'claude-opus-5',
    max_tokens: 2000,
    output_config: {
      effort: 'medium',
      format: zodOutputFormat(PillarsSchema),
    },
    system:
      'You design content strategy for small businesses. Given a business description, its target audience, and ' +
      'target keywords, define 3-6 strategic content pillars: the recurring themes its SEO content should cluster ' +
      'around so every article serves a deliberate purpose instead of being a one-off. Keep each pillar name short ' +
      'and concrete, specific to this business (not generic marketing-speak).',
    messages: [
      {
        role: 'user',
        content: `Business: ${input.businessDescription}\nTarget audience: ${input.targetAudience || 'not specified'}\nTarget keywords: ${input.keywords.join(', ') || 'not specified'}`,
      },
    ],
  })

  return response.parsed_output?.pillars ?? []
}
