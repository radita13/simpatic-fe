import { cookies } from 'next/headers';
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
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  
  if (!token) return null;
  
  const payload = parseJwt(token);
  if (!payload) return null;
  
  return {
    id: payload.id,
    email: payload.email,
    role: payload.role,
    profile: {
      id: payload.id,
      name: '',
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
    redirect('/auth/login');
  }
  
  return user;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<AuthPayload> {
  const user = await requireAuth();
  
  if (!allowedRoles.includes(user.role)) {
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
