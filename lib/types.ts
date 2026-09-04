export interface Project {
  id: string
  title: string
  description: string
  thumbnail_url: string | null
  live_url: string | null
  case_study_url: string | null
  technologies: string[]
  category: string
  featured: boolean
  created_at: string
  updated_at: string
}

export interface SiteContent {
  id: string
  key: string
  value: string
  updated_at: string
}

export interface ClientRequest {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  service: string
  budget: string | null
  timeline: string | null
  message: string
  status: 'new' | 'in_progress' | 'completed' | 'archived'
  created_at: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  description: string
  category: string
  pillar: string | null
  content_html: string
  seo_keywords: string[]
  status: 'draft' | 'published'
  source: 'manual' | 'ai'
  published_at: string | null
  created_at: string
  updated_at: string
}

// ── Sesigo SEO (multi-tenant product area) ──
// Prefixed to avoid ambiguity with SHG Designs' own SiteContent/BlogPost
// types above, which this file also holds.

export interface SesigoSite {
  id: string
  owner_id: string
  name: string
  domain: string | null
  business_description: string
  target_audience: string
  keywords: string[]
  content_pillars: string[]
  api_key: string
  plan: 'trial' | 'starter' | 'pro'
  status: 'active' | 'paused'
  created_at: string
  updated_at: string
}

export interface SesigoGeneratedPost {
  id: string
  site_id: string
  slug: string
  title: string
  description: string
  category: string
  pillar: string | null
  content_html: string
  seo_keywords: string[]
  status: 'draft' | 'published'
  source: 'ai' | 'manual'
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface SesigoPostEvent {
  id: string
  site_id: string
  post_id: string
  event_type: 'impression' | 'click' | 'view'
  visitor_id: string | null
  created_at: string
}

export interface RequestFormData {
  step: number
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  timeline: string
  message: string
}
