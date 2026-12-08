// Shared-password gate. The password lives only in the SITE_PASSWORD
// environment variable (set in Vercel), never in the repository.

export const AUTH_COOKIE = 'dt_auth'

// The cookie holds a hash of the password, so changing SITE_PASSWORD
// signs everyone out.
export async function authToken(password: string): Promise<string> {
  const data = new TextEncoder().encode('downtone-hq:' + password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
