import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

const protectedRoutes: Record<string, string[]> = {
  '/dashboard': ['STUDENT'],
  '/coins': ['STUDENT'],
  '/brand': ['BRAND'],
  '/subscription': ['BRAND'],
  '/admin': ['ADMIN'],
}

export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    return NextResponse.json(
      { error: 'Authentication is not configured for this protected route.' },
      { status: 503 },
    )
  }

  const response = NextResponse.next({ request: { headers: request.headers } })
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        for (const cookie of cookiesToSet) response.cookies.set(cookie.name, cookie.value, cookie.options)
      },
    },
  })
  const { data: { user } } = await supabase.auth.getUser()
  const pathname = request.nextUrl.pathname
  const protectedEntry = Object.entries(protectedRoutes).find(([route]) => pathname === route || pathname.startsWith(`${route}/`))

  if (protectedEntry) {
    if (!user) {
      const login = new URL('/login', request.url)
      login.searchParams.set('next', pathname)
      return NextResponse.redirect(login)
    }
    const role = user.app_metadata.role as string | undefined
    if (!role || !protectedEntry[1].includes(role)) {
      return NextResponse.rewrite(new URL('/forbidden', request.url))
    }
  }
  return response
}

export const config = {
  matcher: ['/dashboard/:path*', '/coins/:path*', '/brand/:path*', '/subscription/:path*', '/admin/:path*', '/gigs/:path*'],
}
