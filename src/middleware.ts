import { NextResponse, type NextRequest } from 'next/server'
import { AUTH_COOKIE, authToken } from './lib/auth'

// Every page and asset requires the shared-password cookie, except the
// login page itself and what it needs to render. If SITE_PASSWORD is not
// set, nobody gets in.
export async function middleware(req: NextRequest) {
  const password = process.env.SITE_PASSWORD
  const cookie = req.cookies.get(AUTH_COOKIE)?.value
  if (password && cookie && cookie === (await authToken(password))) {
    return NextResponse.next()
  }
  const url = req.nextUrl.clone()
  url.pathname = '/login'
  url.search = ''
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!login|api/login|_next/|favicon.ico|brand/Downtone-logo-white.svg).*)'],
}
