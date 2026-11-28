import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, isValidSessionToken } from "./app/lib/auth.js";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasSession = isValidSessionToken(
    request.cookies.get(AUTH_COOKIE_NAME)?.value,
  );

  if (pathname.startsWith("/api/auth/")) return NextResponse.next();

  if (pathname === "/login") {
    return hasSession
      ? NextResponse.redirect(new URL("/", request.url))
      : NextResponse.next();
  }

  return hasSession
    ? NextResponse.next()
    : NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|robots.txt).*)"],
};
