import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify, createRemoteJWKSet } from 'jose';

// Guards /app.html?start=admin|technicians. The login pages store the Supabase
// access token in the `sb-access-token` cookie. The token is VERIFIED here
// (signature + expiry), then app_metadata.role is checked.
// Env: SUPABASE_URL (required unless SUPABASE_JWT_SECRET is set), SUPABASE_JWT_SECRET (legacy HS256, optional).
const LOGIN = '/staff-login.html';
const NEED: Record<string, string[]> = { admin: ['admin'], technicians: ['technician', 'admin'] };

async function roleOf(token: string): Promise<string | null> {
  try {
    const secret = process.env.SUPABASE_JWT_SECRET;
    const { payload } = secret
      ? await jwtVerify(token, new TextEncoder().encode(secret))
      : await jwtVerify(token, createRemoteJWKSet(new URL(`${process.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`)));
    return ((payload.app_metadata as { role?: string } | undefined)?.role) ?? null;
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const allowed = NEED[req.nextUrl.searchParams.get('start') || ''];
  if (!allowed) return NextResponse.next(); // customer views stay public
  const token = req.cookies.get('sb-access-token')?.value || '';
  const role = token ? await roleOf(token) : null;
  if (!role || !allowed.includes(role)) return NextResponse.redirect(new URL(LOGIN, req.url));
  return NextResponse.next();
}

export const config = { matcher: ['/app.html'] };
