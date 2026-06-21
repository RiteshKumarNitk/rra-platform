import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback-secret-change-in-production"
);

// Routes that don't require authentication
const publicRoutes = [
  "/",
  "/about",
  "/contact",
  "/news",
  "/gallery",
  "/media",
  "/tournaments",
  "/players",
  "/coaches",
  "/districts",
  "/rules",
  "/court-specifications",
  "/equipment",
  "/physio-partners",
  "/committee",
  "/donate",
  "/verify",
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/api/auth/login",
  "/api/auth/register",
  "/auth/reset-password",
  "/api/auth/forgot-password",
  "/api/auth/reset-password",
  "/api/contact",
  "/api/donations",
  "/api/certificates/verify",
];

// Routes that require specific roles
const roleBasedRoutes: Record<string, string[]> = {
  "/admin": ["SUPER_ADMIN", "STATE_ADMIN", "DISTRICT_ADMIN"],
  "/api/admin": ["SUPER_ADMIN", "STATE_ADMIN", "DISTRICT_ADMIN"],
  "/membership": ["MEMBER", "PLAYER", "COACH"],
  "/players/dashboard": ["PLAYER"],
  "/coaches/dashboard": ["COACH"],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Allow static files and Next.js internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/fonts") ||
    pathname.startsWith("/documents") ||
    pathname.startsWith("/favicon")
  ) {
    return NextResponse.next();
  }

  // Check for authentication token
  const token =
    request.cookies.get("rra_session")?.value ||
    request.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    // Redirect to login for page requests
    if (!pathname.startsWith("/api")) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const role = payload.role as string;

    // Check role-based access
    for (const [route, allowedRoles] of Object.entries(roleBasedRoutes)) {
      if (pathname.startsWith(route)) {
        if (!allowedRoles.includes(role)) {
          if (!pathname.startsWith("/api")) {
            return NextResponse.redirect(new URL("/", request.url));
          }
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
      }
    }

    return NextResponse.next();
  } catch {
    // Invalid token
    if (!pathname.startsWith("/api")) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images|fonts|documents).*)",
  ],
};
