import { createServerClient } from "@supabase/ssr"
import { type NextRequest, NextResponse } from "next/server"

// Why this exists: Supabase SSR auth tokens are short-lived and need to be
// refreshed on every request. Without this, a Server Component calling
// `supabase.auth.getUser()` (dashboard, review pages, etc.) can see a stale
// or expired session and redirect a legitimately logged-in user to /login.
// This runs before every matched request, refreshes the session if needed,
// and writes the updated cookies onto both the request and the response.

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Touching getUser() is what actually triggers the refresh-if-needed logic.
  // Do not remove this call even though the result isn't used directly here —
  // route-level pages still do their own auth checks and redirects.
  await supabase.auth.getUser()

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static, _next/image (Next.js internals)
     * - favicon.ico, icon.png, logo.svg (static assets)
     * - public resume template thumbnails
     */
    "/((?!_next/static|_next/image|favicon.ico|icon.png|logo.svg|resume-templates).*)",
  ],
}