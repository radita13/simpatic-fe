'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import {
  getStasesService,
  createStaseService,
  updateStaseService,
  deleteStaseService,
  createStaseGroupService,
  updateStaseGroupService,
  deleteStaseGroupService,
  getEligibleStaseStudentsService,
  addGroupMemberService,
  removeGroupMemberService,
} from '@/services/admin/stase.service';
import {
  getStaseTemplatesService,
  createStaseTemplateService,
  updateStaseTemplateService,
  deleteStaseTemplateService,
  restoreStaseTemplateService,
  createStaseAspectService,
  updateStaseAspectService,
  deleteStaseAspectService,
  createStaseSubIndicatorService,
  updateStaseSubIndicatorService,
  deleteStaseSubIndicatorService,
  getStaseTemplateDetailService
} from '@/services/admin/stase-assessment.service';
import { 
  CreateStaseData, 
  UpdateStaseData, 
  CreateStaseGroupData, 
  UpdateStaseGroupData, 
  CreateStaseTemplateData, 
  UpdateStaseTemplateData,
  GetStasesParams
} from '@/types/stase';

async function getAuthToken() {
  const cookieStore = await cookies();
  return (await cookieStore).get('token')?.value;
}

// ==========================================
// STASE ACTIONS
// ==========================================

export async function getStasesAction(params?: unknown) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated', data: [], meta: { totalItems: 0, totalPages: 1 } };

  try {
    const result = await getStasesService(token, params as GetStasesParams);
    if (!result) return { success: false, message: 'Gagal mengambil data stase', data: [], meta: { totalItems: 0, totalPages: 1 } };
    return { success: true, ...result };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Terjadi kesalahan';
    return { success: false, message, data: [], meta: { totalItems: 0, totalPages: 1 } };
  }
}

export async function createStaseAction(data: CreateStaseData) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await createStaseService(token, data);
    revalidatePath('/dashboard/admin/stase');
    return { success: true, message: 'Stase berhasil dibuat' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat stase';
    return { success: false, message };
  }
}

export async function updateStaseAction(id: string, data: UpdateStaseData) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await updateStaseService(token, id, data);
    revalidatePath('/dashboard/admin/stase');
    return { success: true, message: 'Stase berhasil diperbarui' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memperbarui stase';
    return { success: false, message };
  }
}

export async function deleteStaseAction(id: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await deleteStaseService(token, id);
    revalidatePath('/dashboard/admin/stase');
    return { success: true, message: 'Stase berhasil dihapus' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal menghapus stase';
    return { success: false, message };
  }
}

// ==========================================
// GROUP ACTIONS
// ==========================================

export async function createStaseGroupAction(staseId: string, data: CreateStaseGroupData) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await createStaseGroupService(token, staseId, data);
    revalidatePath(`/dashboard/admin/stase/${staseId}`);
    return { success: true, message: 'Kelompok berhasil dibuat' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat kelompok';
    return { success: false, message };
  }
}

export async function updateStaseGroupAction(id: string, staseId: string, data: UpdateStaseGroupData) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await updateStaseGroupService(token, id, data);
    revalidatePath(`/dashboard/admin/stase/${staseId}`);
    return { success: true, message: 'Kelompok berhasil diperbarui' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memperbarui kelompok';
    return { success: false, message };
  }
}

export async function deleteStaseGroupAction(id: string, staseId: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await deleteStaseGroupService(token, id);
    revalidatePath(`/dashboard/admin/stase/${staseId}`);
    return { success: true, message: 'Kelompok berhasil dihapus' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal menghapus kelompok';
    return { success: false, message };
  }
}

// ==========================================
// GROUP MEMBER ACTIONS
// ==========================================

export async function addGroupMemberAction(staseId: string, groupId: string, studentId: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await addGroupMemberService(token, groupId, studentId);
    revalidatePath(`/dashboard/admin/stase/${staseId}`);
    return { success: true, message: 'Mahasiswa berhasil ditambahkan ke kelompok' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal menambah mahasiswa';
    return { success: false, message };
  }
}

export async function removeGroupMemberAction(staseId: string, groupId: string, studentId: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await removeGroupMemberService(token, groupId, studentId);
    revalidatePath(`/dashboard/admin/stase/${staseId}`);
    return { success: true, message: 'Mahasiswa berhasil dikeluarkan dari kelompok' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengeluarkan mahasiswa';
    return { success: false, message };
  }
}

// ==========================================
// TEMPLATE ACTIONS
// ==========================================

export async function getStaseTemplatesAction(params?: unknown) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated', data: [], meta: { totalItems: 0, totalPages: 1 } };

  try {
    const result = await getStaseTemplatesService(token, params as Record<string, unknown>);
    if (!result) return { success: false, message: 'Gagal mengambil template', data: [], meta: { totalItems: 0, totalPages: 1 } };
    return { success: true, ...result };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Terjadi kesalahan';
    return { success: false, message, data: [], meta: { totalItems: 0, totalPages: 1 } };
  }
}

export async function createStaseTemplateAction(data: CreateStaseTemplateData) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await createStaseTemplateService(token, data);
    revalidatePath('/dashboard/admin/stase/templates');
    return { success: true, message: 'Template berhasil dibuat' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat template';
    return { success: false, message };
  }
}

export async function updateStaseTemplateAction(id: string, data: UpdateStaseTemplateData) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await updateStaseTemplateService(token, id, data);
    revalidatePath('/dashboard/admin/stase/templates');
    return { success: true, message: 'Template berhasil diperbarui' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memperbarui template';
    return { success: false, message };
  }
}

export async function deleteStaseTemplateAction(id: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await deleteStaseTemplateService(token, id);
    revalidatePath('/dashboard/admin/stase/templates');
    return { success: true, message: 'Template berhasil dihapus' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal menghapus template';
    return { success: false, message };
  }
}

export async function restoreStaseTemplateAction(id: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await restoreStaseTemplateService(token, id);
    revalidatePath('/dashboard/admin/stase/templates');
    return { success: true, message: 'Template berhasil dipulihkan' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memulihkan template';
    return { success: false, message };
  }
}

// ==========================================
// ASPECT & SUB-INDICATOR ACTIONS
// ==========================================

export async function createStaseAspectAction(templateId: string, name: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await createStaseAspectService(token, templateId, name);
    return { success: true, message: 'Aspek berhasil dibuat' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat aspek';
    return { success: false, message };
  }
}

export async function updateStaseAspectAction(id: string, name: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await updateStaseAspectService(token, id, name);
    return { success: true, message: 'Aspek berhasil diperbarui' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memperbarui aspek';
    return { success: false, message };
  }
}

export async function deleteStaseAspectAction(id: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await deleteStaseAspectService(token, id);
    return { success: true, message: 'Aspek berhasil dihapus' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal menghapus aspek';
    return { success: false, message };
  }
}

export async function createStaseSubIndicatorAction(aspectId: string, data: { name: string; weight: number }) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await createStaseSubIndicatorService(token, aspectId, data);
    return { success: true, message: 'Sub-indikator berhasil dibuat' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat sub-indikator';
    return { success: false, message };
  }
}

export async function updateStaseSubIndicatorAction(id: string, data: { name?: string; weight?: number }) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await updateStaseSubIndicatorService(token, id, data);
    return { success: true, message: 'Sub-indikator berhasil diperbarui' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memperbarui sub-indikator';
    return { success: false, message };
  }
}

export async function deleteStaseSubIndicatorAction(id: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  try {
    await deleteStaseSubIndicatorService(token, id);
    return { success: true, message: 'Sub-indikator berhasil dihapus' };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal menghapus sub-indikator';
    return { success: false, message };
  }
}

// ==========================================
// ADDITIONAL ACTIONS
// ==========================================

export async function getEligibleStudentsAction(staseId: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated', data: [] };

  try {
    const students = await getEligibleStaseStudentsService(token, staseId);
    return { success: true, data: students || [] };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memuat mahasiswa';
    console.error(message);
    return { success: false, message: 'Gagal memuat mahasiswa', data: [] };
  }
}

export async function getStaseTemplateAction(id: string) {
  const token = await getAuthToken();
  if (!token) return { success: false, message: 'Not authenticated', data: null };

  try {
    const template = await getStaseTemplateDetailService(token, id);
    return { success: true, data: template };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal memuat template';
    console.error(message);
    return { success: false, message: 'Gagal memuat template', data: null };
  }
}
