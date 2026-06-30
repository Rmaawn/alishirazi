import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { ADMIN_COOKIE, getAdminSessionToken } from "./lib/admin/auth";

const handleI18n = createMiddleware(routing);

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Guard /[locale]/admin/** — everything except the login page needs a
  // valid session cookie. Runs before the i18n handler.
  const match = pathname.match(/^\/(fa|en)\/admin(?:\/([^/]*))?/);
  if (match) {
    const locale = match[1];
    const firstSegment = match[2] ?? "";
    const isLogin = firstSegment === "login";
    const authed =
      req.cookies.get(ADMIN_COOKIE)?.value === getAdminSessionToken();

    if (!isLogin && !authed) {
      const url = req.nextUrl.clone();
      url.pathname = `/${locale}/admin/login`;
      return NextResponse.redirect(url);
    }
    if (isLogin && authed) {
      const url = req.nextUrl.clone();
      url.pathname = `/${locale}/admin`;
      return NextResponse.redirect(url);
    }
  }

  return handleI18n(req);
}

export const config = {
  // Skip Next internals, API and any path with a file extension (static assets).
  matcher: ["/((?!api|_next|_vercel|static|.*\\..*).*)"],
};
