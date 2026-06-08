import { NextResponse } from "next/server";

/**
 * Server-side gate for the dashboard (Next.js 16 "proxy" convention, the
 * successor to middleware). If there is no session cookie, the user is bounced
 * to login before any dashboard HTML is sent — no flash of protected UI.
 *
 * This is a coarse presence check; the Express backend still verifies the JWT
 * and enforces role-based authorization on every API call (that remains the
 * real security boundary). Role-specific redirects stay client-side because
 * they need a DB lookup.
 *
 * Note: in local dev the session cookie is readable here because cookies ignore
 * port. In production, set COOKIE_DOMAIN on the backend to the shared parent
 * domain so the cookie is visible to this app too.
 */
export default function proxy(request) {
  const token = request.cookies.get("accessToken")?.value;

  if (!token) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
