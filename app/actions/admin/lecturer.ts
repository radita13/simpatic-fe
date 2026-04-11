'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/dal/auth';
import {
  createLecturerService,
  updateLecturerService,
  deleteLecturerService,
} from '@/services/admin/lecturer.service';
import type { LecturerFormData } from '@/types/lecturer';
import { cookies } from 'next/headers';

export async function createLecturerAction(data: LecturerFormData) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await createLecturerService(token, data);
    revalidatePath('/dashboard/admin/lecturer');

    return { success: true, message: 'Dosen berhasil ditambahkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function updateLecturerAction(id: string, data: LecturerFormData) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await updateLecturerService(token, id, data);
    revalidatePath('/dashboard/admin/lecturer');

    return { success: true, message: 'Data dosen berhasil diperbarui' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function deleteLecturerAction(id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await deleteLecturerService(token, id);
    revalidatePath('/dashboard/admin/lecturer');

    return { success: true, message: 'Dosen berhasil dihapus' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}
