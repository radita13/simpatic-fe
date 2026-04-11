'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/dal/auth';
import {
  createCourseService,
  updateCourseService,
  deleteCourseService,
  restoreCourseService,
  getCourseOfferingsService,
} from '@/services/admin/course.service';
import type { CourseFormData, CourseOffering } from '@/types/course';
import { cookies } from 'next/headers';

async function getAuthToken() {
  const cookieStore = await cookies();
  return (await cookieStore).get('token')?.value;
}

export async function createCourseAction(data: CourseFormData) {
  try {
    await requireAdmin();
    const token = await getAuthToken();

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await createCourseService(token, data);
    revalidatePath('/dashboard/admin/courses');

    return { success: true, message: 'Mata kuliah berhasil ditambahkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function updateCourseAction(id: string, data: CourseFormData) {
  try {
    await requireAdmin();
    const token = await getAuthToken();

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await updateCourseService(token, id, data);
    revalidatePath('/dashboard/admin/courses');

    return { success: true, message: 'Mata kuliah berhasil diperbarui' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function deleteCourseAction(id: string) {
  try {
    await requireAdmin();
    const token = await getAuthToken();

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await deleteCourseService(token, id);
    revalidatePath('/dashboard/admin/courses');

    return { success: true, message: 'Mata kuliah berhasil dihapus' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function restoreCourseAction(id: string) {
  try {
    await requireAdmin();
    const token = await getAuthToken();

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await restoreCourseService(token, id);
    revalidatePath('/dashboard/admin/courses');

    return { success: true, message: 'Mata kuliah berhasil dipulihkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function getCourseOfferingsAction(): Promise<{ success: boolean; message: string; data: CourseOffering[] }> {
  try {
    await requireAdmin();
    const token = await getAuthToken();

    if (!token) {
      return { success: false, message: 'Harap login kembali', data: [] };
    }

    const data = await getCourseOfferingsService(token);
    return { success: true, message: 'Data penawaran mata kuliah berhasil diambil', data };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem', data: [] };
  }
}
