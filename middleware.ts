import { NextResponse, type NextRequest } from "next/server";

/** Hardening headers for the private admin area. Auth itself is
 *  enforced server-side in pages/actions (D1 is not read here). */
export function middleware(_req: NextRequest) {
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Content-Type-Options", "nosniff");
  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
