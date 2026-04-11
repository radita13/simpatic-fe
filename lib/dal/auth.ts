import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { UserRole, AuthUser } from '@/types/auth';

interface AuthPayload {
  id: number;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

function parseJwt(token: string): AuthPayload | null {
  try {
    const payloadBase64 = token.split('.')[1];
    if (!payloadBase64) return null;

    const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );
    const payload = JSON.parse(jsonPayload);

    // Check expiration if present
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) return null;

  const payload = parseJwt(token) as
    | (AuthPayload & {
        userId?: string | number;
        sub?: string | number;
        'user-id'?: string | number;
        name?: string;
      })
    | null;
  if (!payload) return null;

  const userId = payload.id || payload.userId || payload.sub || payload['user-id'] || '';

  return {
    id: userId.toString(),
    email: payload.email || '',
    role: (payload.role ? String(payload.role).toLowerCase() : '') as UserRole,
    profile: {
      id: userId.toString(),
      name: payload.name || '',
    },
  };
}

export async function verifyAuth(): Promise<AuthPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) return null;

  return parseJwt(token);
}

export async function requireAuth(): Promise<AuthPayload> {
  const user = await verifyAuth();

  if (!user) {
    const headersList = await headers();
    const referer = headersList.get('referer') || '';
    if (referer.includes('/admin')) {
      redirect('/auth/admin/login');
    }
    redirect('/auth/login');
  }

  return user;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<AuthPayload> {
  const user = await requireAuth();

  const userRoleLower = String(user.role).toLowerCase();
  const allowedLower = allowedRoles.map((r) => String(r).toLowerCase());

  if (!allowedLower.includes(userRoleLower)) {
    redirect('/');
  }

  return user;
}

export async function requireAdmin(): Promise<AuthPayload> {
  return requireRole(['admin']);
}

export async function requireLecturer(): Promise<AuthPayload> {
  return requireRole(['lecturer']);
}

export async function requireStudent(): Promise<AuthPayload> {
  return requireRole(['student']);
}
