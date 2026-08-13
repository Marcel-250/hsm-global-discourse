import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // This middleware runs on every request
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico).*)",
  ],
};

