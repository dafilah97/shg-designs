export type BlogPostMeta = {
  slug: string
  title: string
  description: string
  category: string
}

export const blogPosts: BlogPostMeta[] = [
  {
    slug: 'website-cost-botswana',
    title: 'How Much Does a Website Cost in Botswana? A 2026 Price Guide',
    description:
      "A clear breakdown of what a website actually costs in Botswana in 2026 — from a simple landing page to a full online store — so you can budget with confidence.",
    category: 'Pricing',
  },
  {
    slug: 'orange-money-smega-payments',
    title: 'How to Accept Orange Money & Smega Payments on Your Website',
    description:
      'A practical guide to accepting Orange Money and Smega payments online, so Botswana customers can pay you the way they already prefer.',
    category: 'Payments',
  },
  {
    slug: 'co-bw-vs-com',
    title: '.co.bw vs .com — Which Domain Is Right for Your Botswana Business?',
    description:
      "Choosing between a .co.bw and a .com domain for your Botswana business? Here's how to decide, with the pros and cons of each.",
    category: 'Domains',
  },
]
