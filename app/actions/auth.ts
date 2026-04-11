'use server';

import { requireAuth, getCurrentUser } from '@/lib/dal/auth';

export async function getSessionUser() {
  return await getCurrentUser();
}

export async function protectedServerAction() {
  const user = await requireAuth();
  return { success: true, userId: user.id, role: user.role };
}

export async function adminServerAction() {
  const user = await requireAuth();
  if (user.role !== 'admin') {
    return { success: false, message: 'Unauthorized' };
  }
  return { success: true, message: 'Admin action completed' };
}

export async function lecturerServerAction() {
  const user = await requireAuth();
  if (user.role !== 'lecturer') {
    return { success: false, message: 'Unauthorized' };
  }
  return { success: true, message: 'Lecturer action completed' };
}

export async function studentServerAction() {
  const user = await requireAuth();
  if (user.role !== 'student') {
    return { success: false, message: 'Unauthorized' };
  }
  return { success: true, message: 'Student action completed' };
}
