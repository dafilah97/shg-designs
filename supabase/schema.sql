-- ============================================================
-- SHG Designs — Supabase Schema
-- Run this in the Supabase SQL Editor to bootstrap your database
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────
-- PROJECTS TABLE
-- ─────────────────────────────
create table if not exists public.projects (
  id              uuid primary key default uuid_generate_v4(),
  title           text not null,
  description     text not null,
  thumbnail_url   text,
  live_url        text,
  case_study_url  text,
  technologies    text[]  not null default '{}',
  category        text    not null default 'Website',
  featured        boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function update_updated_at_column()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_updated_at
  before update on public.projects
  for each row execute procedure update_updated_at_column();

-- ─────────────────────────────
-- SITE CONTENT TABLE
-- ─────────────────────────────
create table if not exists public.site_content (
  id          uuid primary key default uuid_generate_v4(),
  key         text unique not null,
  value       text not null default '',
  updated_at  timestamptz not null default now()
);

create trigger site_content_updated_at
  before update on public.site_content
  for each row execute procedure update_updated_at_column();

-- Seed default content
insert into public.site_content (key, value) values
  ('hero_headline',    'Build Your Digital Empire'),
  ('hero_subtext',     'SHG Designs delivers the complete digital infrastructure your business needs — from blazing-fast websites to seamless payment systems, all under one roof.'),
  ('hero_cta_label',   'Request a Quote'),
  ('about_tagline',    'Who We Are'),
  ('about_body',       'SHG Designs is the digital infrastructure division of Sesigo Hive Group — a collective of builders, designers, and strategists obsessed with helping African businesses own their digital presence fully.'),
  ('contact_email',    'info.sesigohive@gmail.com'),
  ('contact_phone',    '+267 77338635'),
  ('contact_address',  'Gaborone, Botswana'),
  ('whatsapp_number',  '26777338635'),
  ('price_website',    'BWP 1,800'),
  ('price_domain',     'BWP 200 / year'),
  ('price_email',      'BWP 50 / mailbox/month'),
  ('price_payment',    'BWP 2,500 once-off'),
  ('price_cms',        'BWP 3,000'),
  ('social_instagram', ''),
  ('social_facebook',  ''),
  ('social_linkedin',  ''),
  ('social_twitter',   '')
on conflict (key) do nothing;

-- ─────────────────────────────
-- CLIENT REQUESTS TABLE
-- ─────────────────────────────
create table if not exists public.client_requests (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  email       text not null,
  phone       text,
  company     text,
  service     text not null,
  budget      text,
  timeline    text,
  message     text,
  status      text not null default 'new'
                check (status in ('new', 'in_progress', 'completed', 'archived')),
  created_at  timestamptz not null default now()
);

-- ─────────────────────────────
-- BLOG POSTS TABLE (AI-generated + manual)
-- ─────────────────────────────
create table if not exists public.blog_posts (
  id              uuid primary key default uuid_generate_v4(),
  slug            text unique not null,
  title           text not null,
  description     text not null,
  category        text not null default 'Guides',
  -- Which content pillar (see lib/content-strategy.ts) this post serves —
  -- the traceable link between an article and the site's actual content
  -- strategy, so posts aren't just random AI output. Nullable so older
  -- rows created before this column existed still work.
  pillar          text,
  content_html    text not null,
  seo_keywords    text[] not null default '{}',
  status          text not null default 'published'
                    check (status in ('draft', 'published')),
  source          text not null default 'manual'
                    check (source in ('manual', 'ai')),
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Safe to re-run against a database where blog_posts already exists from
-- before this column was added.
alter table public.blog_posts add column if not exists pillar text;

create trigger blog_posts_updated_at
  before update on public.blog_posts
  for each row execute procedure update_updated_at_column();

-- ─────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────

-- Projects: public read, authenticated write
alter table public.projects enable row level security;

create policy "Public can read projects"
  on public.projects for select using (true);

create policy "Authenticated users can insert projects"
  on public.projects for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update projects"
  on public.projects for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete projects"
  on public.projects for delete
  using (auth.role() = 'authenticated');

-- Site content: public read, authenticated write
alter table public.site_content enable row level security;

create policy "Public can read site content"
  on public.site_content for select using (true);

create policy "Authenticated users can upsert site content"
  on public.site_content for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Client requests: anyone can insert, only authenticated can read/update
alter table public.client_requests enable row level security;

create policy "Anyone can submit a request"
  on public.client_requests for insert
  with check (true);

create policy "Authenticated users can read requests"
  on public.client_requests for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can update request status"
  on public.client_requests for update
  using (auth.role() = 'authenticated');

-- Blog posts: public read (published only), authenticated read/write all
alter table public.blog_posts enable row level security;

create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (status = 'published');

create policy "Authenticated users can read all blog posts"
  on public.blog_posts for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert blog posts"
  on public.blog_posts for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update blog posts"
  on public.blog_posts for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete blog posts"
  on public.blog_posts for delete
  using (auth.role() = 'authenticated');

-- Note: the AI content-generation script writes via the Supabase
-- service_role key (SUPABASE_SERVICE_ROLE_KEY), which bypasses RLS
-- entirely — it does not rely on the policies above. Those policies
-- exist for the admin panel's browser session and any future manual
-- authoring flow.

-- ─────────────────────────────
-- STORAGE BUCKET
-- ─────────────────────────────
-- Run in Supabase Dashboard > Storage > New bucket
-- Bucket name: shg-assets
-- Public: true
-- Allowed MIME types: image/jpeg, image/png, image/webp, image/gif, image/svg+xml
