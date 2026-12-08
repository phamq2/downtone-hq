import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Downtone HQ',
  robots: { index: false, follow: false },
}

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ e?: string }>
}) {
  const { e } = await searchParams
  return (
    <main className="login">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/Downtone-logo-white.svg" alt="Downtone" className="login-mark" />
      <form method="post" action="/api/login" className="login-form">
        <label htmlFor="pw" className="login-label">Password</label>
        <input
          id="pw"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="login-input"
        />
        <button type="submit" className="login-btn">Enter</button>
        {e && (
          <p className="login-err">
            {e === 'config' ? 'Login is not set up yet.' : 'That password isn’t right.'}
          </p>
        )}
      </form>
    </main>
  )
}
