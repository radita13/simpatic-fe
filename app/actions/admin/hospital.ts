'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { requireAdmin } from '@/lib/dal/auth';
import { CreateHospitalData, UpdateHospitalData } from '@/types/hospital';
import {
  createHospitalService,
  updateHospitalService,
  deleteHospitalService,
  restoreHospitalService,
} from '@/services/admin/hospital.service';

export async function createHospitalAction(data: CreateHospitalData) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Sesi berakhir, silakan login kembali' };

    const result = await createHospitalService(token, data);
    revalidatePath('/dashboard/admin/hospitals');
    return { success: true, data: result };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}

export async function updateHospitalAction(id: string, data: UpdateHospitalData) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Sesi berakhir, silakan login kembali' };

    const result = await updateHospitalService(token, id, data);
    revalidatePath('/dashboard/admin/hospitals');
    return { success: true, data: result };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}

export async function deleteHospitalAction(id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Sesi berakhir, silakan login kembali' };

    await deleteHospitalService(token, id);
    revalidatePath('/dashboard/admin/hospitals');
    return { success: true };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}

export async function restoreHospitalAction(id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return { success: false, error: 'Sesi berakhir, silakan login kembali' };

    await restoreHospitalService(token, id);
    revalidatePath('/dashboard/admin/hospitals');
    return { success: true };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan sistem' };
  }
}
