'use server';

import { requireAdmin } from '@/lib/dal/auth';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { getEligibleClassesService, assignStudentClassService } from '@/services/admin/plotting.service';

/**
 * Helper to get token safely (only runs on Server)
 */
async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get('token')?.value || '';
}

export async function getEligibleClassesAction(studentId: string) {
  await requireAdmin();

  const token = await getAuthToken();
  if (!token) return { success: false, message: 'No auth token found' };

  return await getEligibleClassesService(token, studentId);
}

export async function assignStudentClassAction(studentId: string, classId: string) {
  await requireAdmin();

  const token = await getAuthToken();
  if (!token) return { success: false, message: 'No auth token found' };

  const res = await assignStudentClassService(token, { studentId, classId });

  if (res.success) {
    revalidatePath('/dashboard/admin/plotting');
  }

  return res;
}
