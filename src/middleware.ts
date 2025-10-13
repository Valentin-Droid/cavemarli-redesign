/**
 * Middleware Next.js pour la protection des routes admin
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Routes admin protégées (sauf /admin/login)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    // TODO: Vérifier la session NextAuth après installation
    // Pour l'instant, on laisse passer (à sécuriser)
    // const token = request.cookies.get("next-auth.session-token");
    // if (!token) {
    //   return NextResponse.redirect(new URL("/admin/login", request.url));
    // }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
