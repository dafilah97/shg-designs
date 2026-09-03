/**
 * SHG Designs' content pillars — the recurring themes the blog is meant to
 * cover. scripts/generate-blog-post.ts assigns every new AI post to
 * whichever pillar has the fewest published posts so far, so content stays
 * on-strategy instead of drifting toward whatever topic is easiest.
 */
export const CONTENT_PILLARS = [
  'Pricing & Value',
  'Payments & Local Methods',
  'Domains & Business Identity',
  'Website Design & Performance',
  'Business Email & Professionalism',
] as const
