'use server';

import { requireAdmin } from '@/lib/dal/auth';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import {
  createStudentService,
  updateStudentService,
  deleteStudentService,
} from '@/services/admin/student.service';
import { Student } from '@/types/student';

/**
 * Helper to get token safely (only runs on Server)
 */
async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get('token')?.value || '';
}

export async function createStudentAction(data: Omit<Student, 'id' | 'academicPeriod'>) {
  // 1. Verify Authentication & Authorization
  await requireAdmin();

  // 2. Extract Token
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'No auth token found' };

  // 3. Call Service
  const res = await createStudentService(token, data);

  // 4. Revalidate cache if success
  if (res.success) {
    revalidatePath('/dashboard/admin/student');
  }

  return res;
}

export async function updateStudentAction(
  id: string,
  data: Partial<Omit<Student, 'id' | 'academicPeriod' | 'academicPeriodId'>>,
) {
  await requireAdmin();
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'No auth token found' };

  const res = await updateStudentService(token, id, data);

  if (res.success) {
    revalidatePath('/dashboard/admin/student');
  }

  return res;
}

export async function deleteStudentAction(id: string) {
  await requireAdmin();
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'No auth token found' };

  const res = await deleteStudentService(token, id);

  if (res.success) {
    revalidatePath('/dashboard/admin/student');
  }

  return res;
}
