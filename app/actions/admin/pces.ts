'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/dal/auth';
import {
  createPcesTemplateService,
  updatePcesTemplateService,
  deletePcesTemplateService,
  restorePcesTemplateService,
  addPcesCategoryService,
  updatePcesCategoryService,
  deletePcesCategoryService,
  addPcesIndicatorService,
  updatePcesIndicatorService,
  deletePcesIndicatorService,
  updatePcesThresholdService,
} from '@/services/admin/pces.service';
import { cookies } from 'next/headers';

export async function createPcesTemplateAction(data: {
  name: string;
  description?: string;
  courseOfferingId: string;
  minScore?: number;
}) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await createPcesTemplateService(token, data);
    revalidatePath('/dashboard/admin/pces');

    return { success: true, message: 'Template PCES berhasil ditambahkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function updatePcesTemplateAction(
  id: string,
  data: { name?: string; description?: string; minScore?: number }
) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await updatePcesTemplateService(token, id, data);
    revalidatePath('/dashboard/admin/pces');
    revalidatePath(`/dashboard/admin/pces/${id}`);

    return { success: true, message: 'Template PCES berhasil diperbarui' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal memperbarui template' };
  }
}

export async function deletePcesTemplateAction(id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await deletePcesTemplateService(token, id);
    revalidatePath('/dashboard/admin/pces');

    return { success: true, message: 'Template PCES berhasil dihapus' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal menghapus template' };
  }
}

export async function restorePcesTemplateAction(id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await restorePcesTemplateService(token, id);
    revalidatePath('/dashboard/admin/pces');

    return { success: true, message: 'Template PCES berhasil dipulihkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal memulihkan template' };
  }
}

export async function addPcesCategoryAction(
  templateId: string,
  data: { name: string; description?: string }
) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await addPcesCategoryService(token, templateId, data);
    revalidatePath(`/dashboard/admin/pces/${templateId}`);

    return { success: true, message: 'Kategori berhasil ditambahkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function addPcesIndicatorAction(
  templateId: string,
  categoryId: string,
  data: { description: string }
) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await addPcesIndicatorService(token, categoryId, data);
    revalidatePath(`/dashboard/admin/pces/${templateId}`);

    return { success: true, message: 'Indikator berhasil ditambahkan' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}

export async function updatePcesCategoryAction(
  templateId: string,
  id: string,
  data: { name: string; description?: string }
) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await updatePcesCategoryService(token, id, data);
    revalidatePath(`/dashboard/admin/pces/${templateId}`);

    return { success: true, message: 'Kategori berhasil diperbarui' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal memperbarui kategori' };
  }
}

export async function deletePcesCategoryAction(templateId: string, id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await deletePcesCategoryService(token, id);
    revalidatePath(`/dashboard/admin/pces/${templateId}`);

    return { success: true, message: 'Kategori berhasil dihapus' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal menghapus kategori' };
  }
}

export async function updatePcesIndicatorAction(
  templateId: string,
  id: string,
  data: { description: string }
) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await updatePcesIndicatorService(token, id, data);
    revalidatePath(`/dashboard/admin/pces/${templateId}`);

    return { success: true, message: 'Indikator berhasil diperbarui' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal memperbarui indikator' };
  }
}

export async function deletePcesIndicatorAction(templateId: string, id: string) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return { success: false, message: 'Harap login kembali' };

    await deletePcesIndicatorService(token, id);
    revalidatePath(`/dashboard/admin/pces/${templateId}`);

    return { success: true, message: 'Indikator berhasil dihapus' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Gagal menghapus indikator' };
  }
}

export async function updatePcesThresholdAction(data: {
  academicPeriodId: string;
  threshold: number;
}) {
  try {
    await requireAdmin();
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return { success: false, message: 'Harap login kembali' };
    }

    await updatePcesThresholdService(token, data);
    revalidatePath('/dashboard/admin/pces');

    return { success: true, message: 'Ambang batas kelulusan berhasil diperbarui' };
  } catch (error: unknown) {
    const err = error as Error;
    return { success: false, message: err.message || 'Terjadi kesalahan sistem' };
  }
}
