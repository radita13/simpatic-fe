'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/dal/auth';
import { cookies } from 'next/headers';
import {
  createAcademicPeriodService,
  updateAcademicPeriodService,
  deleteAcademicPeriodService,
} from '@/services/admin/academic.service';
import { AcademicPeriodFormValues } from '@/validators/academic';

/**
 * Helper to get token safely (only runs on Server)
 */
async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get('token')?.value || '';
}

export async function createAcademicPeriodAction(data: AcademicPeriodFormValues) {
  await requireAdmin();
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Tidak terautentikasi' };

  try {
    const response = await createAcademicPeriodService(token, data);

    if (response.success) {
      revalidatePath('/dashboard/admin/academic-periods');
      revalidatePath('/dashboard/admin/student');
    }

    return response;
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Gagal menambahkan periode akademik',
    };
  }
}

export async function updateAcademicPeriodAction(id: string, data: AcademicPeriodFormValues) {
  await requireAdmin();
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Tidak terautentikasi' };

  try {
    const response = await updateAcademicPeriodService(token, id, data);

    if (response.success) {
      revalidatePath('/dashboard/admin/academic-periods');
      revalidatePath('/dashboard/admin/student');
    }

    return response;
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Gagal mengupdate periode',
    };
  }
}

export async function deleteAcademicPeriodAction(id: string) {
  await requireAdmin();
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Tidak terautentikasi' };

  try {
    const response = await deleteAcademicPeriodService(token, id);

    if (response.success) {
      revalidatePath('/dashboard/admin/academic-periods');
      revalidatePath('/dashboard/admin/student');
    }

    return response;
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Gagal menghapus periode',
    };
  }
}
