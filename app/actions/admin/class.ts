'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/dal/auth';
import { ClassFormData } from '@/types/class';
import { cookies } from 'next/headers';
import {
  createClassService,
  updateClassService,
  deleteClassService,
} from '@/services/admin/class.service';

export async function createClassAction(data: ClassFormData) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Harap login kembali' };

    const result = await createClassService(token, data);
    revalidatePath('/dashboard/admin/classes');
    return { success: true, data: result };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}

export async function updateClassAction(id: string, data: ClassFormData) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Harap login kembali' };

    const result = await updateClassService(token, id, data);
    revalidatePath('/dashboard/admin/classes');
    return { success: true, data: result };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}

export async function deleteClassAction(id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Harap login kembali' };

    await deleteClassService(token, id);
    revalidatePath('/dashboard/admin/classes');
    return { success: true };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}
