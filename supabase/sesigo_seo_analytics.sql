-- ============================================================
-- Sesigo SEO — Performance analytics
-- Run this once in the Supabase SQL Editor for the shg-designs project.
--
-- Adds self-hosted event tracking (widget impressions, "read more"
-- clicks, and hosted-article views) for Sesigo SEO customer sites. This
-- powers the dashboard's Performance section — no external Google
-- Search Console / Analytics account required.
-- ============================================================

create table if not exists public.post_events (
  id          uuid primary key default uuid_generate_v4(),
  site_id     uuid not null references public.sites(id) on delete cascade,
  post_id     uuid not null references public.generated_posts(id) on delete cascade,
  event_type  text not null check (event_type in ('impression', 'click', 'view')),
  -- Anonymous, client-generated id (localStorage on the customer's
  -- domain for widget events, a cookie on our own domain for hosted
  -- article views) — lets the dashboard report unique visitors without
  -- any personal data.
  visitor_id  text,
  created_at  timestamptz not null default now()
);

create index if not exists post_events_site_id_idx on public.post_events(site_id);
create index if not exists post_events_post_id_idx on public.post_events(post_id);
create index if not exists post_events_created_at_idx on public.post_events(created_at);

alter table public.post_events enable row level security;

-- Owners can read analytics for their own sites only.
create policy "Owners can read own site events"
  on public.post_events for select
  using (
    exists (
      select 1 from public.sites
      where sites.id = post_events.site_id
      and sites.owner_id = auth.uid()
    )
  );

-- Deliberately no public insert/update/delete policy: all writes go
-- through POST /api/sesigo-seo/v1/events, which uses the service-role
-- client (lib/sesigo-seo-admin.ts) and validates the site's api_key plus
-- post ownership before inserting. This keeps the anon key from ever
-- being able to write into this table directly, same trust model as the
-- existing public posts-read API.
