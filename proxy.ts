import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function proxy(request: NextRequest) {
  let token = request.cookies.get('token')?.value;
  const refreshToken = request.cookies.get('refreshToken')?.value;
  const { pathname } = request.nextUrl;
  const isServerAction = request.headers.has('next-action');
  const isAuthRoute = pathname.startsWith('/auth');

  // Prevent middleware from intercepting Server Actions on Auth Routes (e.g., login setAuthCookie)
  if (isAuthRoute && isServerAction) {
    return NextResponse.next();
  }

  let role = null;
  let isExpired = false;
  let newAccessToken = null;

  // Parse existing token
  if (token) {
    try {
      const payloadBase64 = token.split('.')[1];
      if (payloadBase64) {
        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join(''),
        );
        const payload = JSON.parse(jsonPayload);
        if (payload.exp && payload.exp * 1000 < Date.now()) {
          isExpired = true;
        } else {
          role = String(payload.role).toLowerCase();
        }
      }
    } catch {}
  }

  // Attempt refresh if expired or missing but we have refreshToken
  if ((isExpired || !token) && refreshToken) {
    try {
      const res = await fetch(`${API_URL}/api/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (res.ok) {
        const json = await res.json();
        newAccessToken = json?.data?.accessToken;

        if (newAccessToken) {
          token = newAccessToken;
          isExpired = false;

          // Re-parse the NEW token to get the role
          const payloadBase64 = newAccessToken.split('.')[1];
          if (payloadBase64) {
            const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
              atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join(''),
            );
            const payload = JSON.parse(jsonPayload);
            role = String(payload.role).toLowerCase();
          }
        }
      }
    } catch (e) {
      console.warn('Failed to refresh token in middleware:', e);
    }
  }

  // Prepare base response
  let response = NextResponse.next();
  const requestHeaders = new Headers(request.headers);

  // If we generated a new token, we MUST attach it to the request and response
  if (newAccessToken) {
    const existingCookies = requestHeaders.get('cookie') || '';
    requestHeaders.set('cookie', `token=${newAccessToken}; ${existingCookies}`);
    
    response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
    
    // The browser needs to save it
    response.cookies.set({
      name: 'token',
      value: newAccessToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // Allow staying alive while refresh token works
    });
  }

  const isDashboardRoute = pathname.startsWith('/dashboard');

  if (isAuthRoute) {
    if (token && !isExpired && role) {
      let dashboardPath = '/';
      if (role === 'admin') dashboardPath = '/dashboard/admin';
      if (role === 'lecturer') dashboardPath = '/dashboard/dosen';
      if (role === 'student') dashboardPath = '/dashboard/mahasiswa';

      const redirectRes = NextResponse.redirect(new URL(dashboardPath, request.url));
      if (newAccessToken) {
        redirectRes.cookies.set({
          name: 'token',
          value: newAccessToken,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
        });
      }
      return redirectRes;
    } else {
      if (isExpired || !token) {
        response.cookies.delete('token');
      }
      return response;
    }
  }

  if (isDashboardRoute) {
    if (!token || isExpired || !role) {
      const loginPath = pathname.startsWith('/dashboard/admin')
        ? '/auth/admin/login'
        : '/auth/login';
      const redirectRes = NextResponse.redirect(new URL(loginPath, request.url));
      redirectRes.cookies.delete('token');
      return redirectRes;
    }

    if (role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
      const r = NextResponse.redirect(new URL('/dashboard/admin', request.url));
      if (newAccessToken) r.cookies.set('token', newAccessToken, { httpOnly: true, path: '/' });
      return r;
    }
    if (role === 'lecturer' && !pathname.startsWith('/dashboard/dosen')) {
      const r = NextResponse.redirect(new URL('/dashboard/dosen', request.url));
      if (newAccessToken) r.cookies.set('token', newAccessToken, { httpOnly: true, path: '/' });
      return r;
    }
    if (role === 'student' && !pathname.startsWith('/dashboard/mahasiswa')) {
      const r = NextResponse.redirect(new URL('/dashboard/mahasiswa', request.url));
      if (newAccessToken) r.cookies.set('token', newAccessToken, { httpOnly: true, path: '/' });
      return r;
    }
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|images|favicon.ico).*)'],
};
