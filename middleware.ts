import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // /admin/* is the SHG Designs team's own CMS — gated to a specific
  // admin email, not just "any authenticated user". That distinction
  // matters now that /sesigo-seo/* customer signups share this same
  // Supabase project's auth pool: a Sesigo SEO customer authenticating
  // must never be treated as an SHG Designs admin.
  const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || 'info.sesigohive@gmail.com')
    .split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
  const isAdmin = !!user && ADMIN_EMAILS.includes((user.email || '').toLowerCase())

  const pathname = request.nextUrl.pathname
  const isAdminRoute = pathname.startsWith('/admin')
  const isAdminLoginRoute = pathname === '/admin/login'

  if (isAdminRoute && !isAdminLoginRoute && !isAdmin) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin/login'
    return NextResponse.redirect(url)
  }

  if (isAdminLoginRoute && isAdmin) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin'
    return NextResponse.redirect(url)
  }

  // /sesigo-seo/dashboard/* is the customer-facing product area — any
  // authenticated user is fine here (each customer only ever sees their
  // own sites/posts, enforced by RLS), it just needs *someone* logged in.
  const isSesigoDashboardRoute = pathname.startsWith('/sesigo-seo/dashboard')
  const isSesigoAuthRoute = pathname === '/sesigo-seo/login' || pathname === '/sesigo-seo/signup'

  if (isSesigoDashboardRoute && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/sesigo-seo/login'
    return NextResponse.redirect(url)
  }

  if (isSesigoAuthRoute && user) {
    const url = request.nextUrl.clone()
    url.pathname = '/sesigo-seo/dashboard'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/admin/:path*', '/sesigo-seo/dashboard/:path*', '/sesigo-seo/login', '/sesigo-seo/signup'],
}
