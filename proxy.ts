import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname.startsWith('/auth');
  if (token && isAuthRoute) {
    let role = null;

    try {
      const payloadBase64 = token.split('.')[1];
      if (payloadBase64) {
        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        const payload = JSON.parse(jsonPayload);
        role = payload.role;
      }
    } catch (error) {
      console.warn('Failed to parse JWT token in middleware:', error);
    }

    let dashboardPath = '/';
    if (role === 'admin') dashboardPath = '/dashboard/admin';
    if (role === 'lecturer') dashboardPath = '/dashboard/dosen';
    if (role === 'student') dashboardPath = '/dashboard/mahasiswa';

    return NextResponse.redirect(new URL(dashboardPath, request.url));
  }

  const isDashboardRoute = pathname.startsWith('/dashboard');

  if (isDashboardRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    let role = null;
    try {
      const payloadBase64 = token.split('.')[1];
      if (payloadBase64) {
        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        role = JSON.parse(jsonPayload).role;
      }
    } catch {
    }

    if (role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
      return NextResponse.redirect(new URL('/dashboard/admin', request.url));
    }
    if (role === 'lecturer' && !pathname.startsWith('/dashboard/dosen')) {
      return NextResponse.redirect(new URL('/dashboard/dosen', request.url));
    }
    if (role === 'student' && !pathname.startsWith('/dashboard/mahasiswa')) {
      return NextResponse.redirect(new URL('/dashboard/mahasiswa', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|images|favicon.ico).*)',
  ],
};
