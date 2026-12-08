import { NextResponse } from 'next/server'
import { AUTH_COOKIE, authToken } from '@/lib/auth'

export async function POST(req: Request) {
  const password = process.env.SITE_PASSWORD
  const form = await req.formData()
  const given = String(form.get('password') ?? '')
  const back = new URL('/login', req.url)

  if (!password) {
    back.searchParams.set('e', 'config')
    return NextResponse.redirect(back, 303)
  }
  if (given !== password) {
    back.searchParams.set('e', 'wrong')
    return NextResponse.redirect(back, 303)
  }

  const res = NextResponse.redirect(new URL('/', req.url), 303)
  res.cookies.set(AUTH_COOKIE, await authToken(password), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
  return res
}
