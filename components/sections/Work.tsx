import Image from 'next/image'
import { createClient } from '@/lib/supabase-public'
import type { Project } from '@/lib/types'

// Screenshots of the live sites, keyed by a word in the project title.
// Projects added in /admin/projects without one here use their thumbnail.
const SCREENSHOTS: [match: string, src: string][] = [
  ['newtrends', '/work/new-trends.jpg'],
  ['badasu', '/work/badasu-associates.jpg'],
  ['hive league', '/work/sesigo-hive-league.jpg'],
]

const COPY: Record<string, { name: string; text: string; url: string }> = {
  '/work/new-trends.jpg': {
    name: 'New Trends Printers',
    text: 'Online shop for custom jerseys, banners and printing in Broadhurst Industrial, with ordering on WhatsApp.',
    url: 'https://newtrends.shop.bw/',
  },
  '/work/badasu-associates.jpg': {
    name: 'Badasu & Associates',
    text: 'Website for a firm of attorneys, notaries and conveyancers.',
    url: 'https://badasuandassociates.co.bw/',
  },
  '/work/sesigo-hive-league.jpg': {
    name: 'Sesigo Hive League',
    text: 'Fixtures, results, stats and club portals for local football. Built for our own group.',
    url: 'https://sesigohiveleague.co.bw/',
  },
}

type Item = { name: string; text: string; url: string | null; image: string }

const DEFAULT_ITEMS: Item[] = SCREENSHOTS.map(([, image]) => ({ ...COPY[image], image }))

async function getWork(): Promise<Item[]> {
  const { data } = await createClient()
    .from('projects')
    .select('title, description, thumbnail_url, live_url')
    .order('created_at', { ascending: false })
  if (!data?.length) return DEFAULT_ITEMS

  return (data as Pick<Project, 'title' | 'description' | 'thumbnail_url' | 'live_url'>[]).flatMap((p) => {
    const image = SCREENSHOTS.find(([match]) => p.title.toLowerCase().includes(match))?.[1]
    if (image) return [{ ...COPY[image], image }]
    // Skip entries whose thumbnail is a web page rather than a picture.
    if (!p.thumbnail_url || !/\.(png|jpe?g|webp|avif)(\?|$)/i.test(p.thumbnail_url)) return []
    return [{ name: p.title, text: p.description, url: p.live_url, image: p.thumbnail_url }]
  })
}

function Shot({ item, lead }: { item: Item; lead?: boolean }) {
  const body = (
    <>
      <Image
        src={item.image}
        alt={`Screenshot of the ${item.name} website`}
        width={1440}
        height={900}
        priority={lead}
        sizes={lead ? '(max-width: 1024px) 100vw, 820px' : '(max-width: 640px) 100vw, 400px'}
        className="aspect-[16/10] w-full rounded-md object-cover object-top"
      />
      <span className="mt-4 block text-xl font-bold group-hover:underline underline-offset-4">{item.name}</span>
      <span className="mt-1 block max-w-md text-brand-100">{item.text}</span>
    </>
  )
  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">{body}</a>
  ) : (
    <div>{body}</div>
  )
}

export default async function Work() {
  const [lead, ...rest] = await getWork()
  if (!lead) return null

  return (
    <section id="work" className="bg-brand-800 text-white">
      <div className="wrap py-10 md:py-14">
        <h2 className="sr-only">Our work</h2>
        <div className="grid gap-10 lg:grid-cols-[2.6fr_1fr] lg:gap-12">
          <Shot item={lead} lead />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 lg:content-between lg:gap-8">
            {rest.slice(0, 2).map((item) => <Shot key={item.name} item={item} />)}
          </div>
        </div>
        {rest.length > 2 && (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(2).map((item) => <Shot key={item.name} item={item} />)}
          </div>
        )}
      </div>
    </section>
  )
}
