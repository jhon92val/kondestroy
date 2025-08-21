import { NextRequest, NextResponse } from 'next/server';
import { getSession, sessionOptions } from './lib/session';

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  const session = await getSession();
  const { pathname } = request.nextUrl;

  const isLoggedIn = !!session.user;

  // If user is logged in and tries to access login page, redirect to admin dashboard
  if (isLoggedIn && pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  // If user is not logged in and tries to access any admin page, redirect to login
  if (!isLoggedIn && pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*', '/login'],
};
