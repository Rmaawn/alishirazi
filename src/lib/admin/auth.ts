/**
 * Single-password admin auth — no database, Edge-compatible.
 *
 * Login verifies the password against ADMIN_PASSWORD and sets an httpOnly
 * cookie whose value is the secret ADMIN_SESSION_TOKEN. The middleware (Edge)
 * simply compares the cookie to that same env token. Both values are secrets
 * set in the Vercel project; the token is never exposed to client JS.
 *
 * Dev fallbacks let the panel work locally with zero config — set real values
 * in production (see .env.example).
 */
export const ADMIN_COOKIE = "admin_session";

export const getAdminPassword = () => process.env.ADMIN_PASSWORD || "admin";

export const getAdminSessionToken = () =>
  process.env.ADMIN_SESSION_TOKEN || "ali-shirazi-dev-session";

export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 12; // 12 hours
