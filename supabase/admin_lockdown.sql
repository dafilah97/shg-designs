-- ============================================================
-- SHG Designs — Admin lockdown migration
-- Run this once in the Supabase SQL Editor for the shg-designs project.
--
-- Why: RLS policies previously granted write/read-all access to ANY
-- authenticated Supabase user via `auth.role() = 'authenticated'`. That
-- was fine while the only account in this project was the SHG Designs
-- admin — it stops being fine once Sesigo SEO customer signups share
-- this same Supabase project's auth pool. This locks those policies down
-- to a specific admin email instead, checked at the database level (not
-- just in the Next.js middleware, which only gates the UI, not direct
-- REST API calls to Supabase).
-- ============================================================

create or replace function public.is_shg_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() ->> 'email') = 'info.sesigohive@gmail.com', false)
$$;

-- Projects
alter policy "Authenticated users can insert projects"
  on public.projects with check (public.is_shg_admin());
alter policy "Authenticated users can update projects"
  on public.projects using (public.is_shg_admin());
alter policy "Authenticated users can delete projects"
  on public.projects using (public.is_shg_admin());

-- Site content
alter policy "Authenticated users can upsert site content"
  on public.site_content using (public.is_shg_admin()) with check (public.is_shg_admin());

-- Client requests (contains customer PII — name, email, phone, company, message)
alter policy "Authenticated users can read requests"
  on public.client_requests using (public.is_shg_admin());
alter policy "Authenticated users can update request status"
  on public.client_requests using (public.is_shg_admin());

-- Blog posts
alter policy "Authenticated users can read all blog posts"
  on public.blog_posts using (public.is_shg_admin());
alter policy "Authenticated users can insert blog posts"
  on public.blog_posts with check (public.is_shg_admin());
alter policy "Authenticated users can update blog posts"
  on public.blog_posts using (public.is_shg_admin());
alter policy "Authenticated users can delete blog posts"
  on public.blog_posts using (public.is_shg_admin());

-- Note: public-read policies (projects, site_content, published blog
-- posts) are untouched — those are meant to be open. The AI generation
-- script still bypasses all of this via the service_role key, unaffected
-- by any of these policies.
