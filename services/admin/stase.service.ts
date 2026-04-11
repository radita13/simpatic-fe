import {
  Stase,
  GetStasesParams,
  CreateStaseData,
  UpdateStaseData,
  StaseGroup,
  CreateStaseGroupData,
  UpdateStaseGroupData
} from '@/types/stase';
import { Student } from '@/types/student';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin`;

// ==========================================
// STASE CRUD
// ==========================================

export async function getStasesService(
  token: string,
  params?: GetStasesParams
): Promise<{ data: Stase[]; meta: { totalItems: number; totalPages: number } } | null> {
  try {
    const url = new URL(`${API_BASE_URL}/stases`);
    if (params?.page) url.searchParams.append('page', params.page.toString());
    if (params?.limit) url.searchParams.append('limit', params.limit.toString());
    if (params?.search) url.searchParams.append('search', params.search);
    if (params?.courseOfferingId) url.searchParams.append('courseOfferingId', params.courseOfferingId);
    if (params?.deleted) url.searchParams.append('deleted', 'true');

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`getStasesService failed: ${response.status}`, errorText);
      return null;
    }

    const json = await response.json();
    const data = json.data;

    return {
      data: data.items || [],
      meta: {
        totalItems: data.total || 0,
        totalPages: data.totalPages || 1,
      },
    };
  } catch (error) {
    console.error('getStasesService error:', error);
    return null;
  }
}

export async function createStaseService(token: string, data: CreateStaseData) {
  try {
    const response = await fetch(`${API_BASE_URL}/stases`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal membuat stase');
    return json.data;
  } catch (error) {
    console.error('createStaseService error:', error);
    throw error;
  }
}

export async function getStaseDetailService(token: string, id: string): Promise<Stase | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/stases/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getStaseDetailService error:', error);
    return null;
  }
}

export async function updateStaseService(token: string, id: string, data: UpdateStaseData) {
  try {
    const response = await fetch(`${API_BASE_URL}/stases/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal memperbarui stase');
    return json.data;
  } catch (error) {
    console.error('updateStaseService error:', error);
    throw error;
  }
}

export async function deleteStaseService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stases/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus stase');
    }
  } catch (error) {
    console.error('deleteStaseService error:', error);
    throw error;
  }
}

// ==========================================
// STASE GROUPS
// ==========================================

export async function getStaseGroupDetailService(token: string, id: string): Promise<StaseGroup | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-groups/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getStaseGroupDetailService error:', error);
    return null;
  }
}

export async function createStaseGroupService(token: string, staseId: string, data: CreateStaseGroupData) {
  try {
    const response = await fetch(`${API_BASE_URL}/stases/${staseId}/groups`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal membuat kelompok');
    return json.data;
  } catch (error) {
    console.error('createStaseGroupService error:', error);
    throw error;
  }
}

export async function updateStaseGroupService(token: string, groupId: string, data: UpdateStaseGroupData) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-groups/${groupId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal memperbarui kelompok');
    return json.data;
  } catch (error) {
    console.error('updateStaseGroupService error:', error);
    throw error;
  }
}

export async function deleteStaseGroupService(token: string, groupId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-groups/${groupId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus kelompok');
    }
  } catch (error) {
    console.error('deleteStaseGroupService error:', error);
    throw error;
  }
}

// ==========================================
// STASE GROUP MEMBERS
// ==========================================

export async function addGroupMemberService(token: string, groupId: string, studentId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-groups/${groupId}/members`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ studentId }),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal menambah mahasiswa ke kelompok');
    return json.data;
  } catch (error) {
    console.error('addGroupMemberService error:', error);
    throw error;
  }
}

export async function removeGroupMemberService(token: string, groupId: string, studentId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-groups/${groupId}/members/${studentId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal mengeluarkan mahasiswa dari kelompok');
    }
  } catch (error) {
    console.error('removeGroupMemberService error:', error);
    throw error;
  }
}

export async function getEligibleStaseStudentsService(
  token: string,
  staseId: string,
  params?: { prodi?: string; classId?: string }
): Promise<Student[] | null> {
  try {
    const url = new URL(`${API_BASE_URL}/stases/${staseId}/eligible-students`);
    if (params?.prodi) url.searchParams.append('prodi', params.prodi);
    if (params?.classId) url.searchParams.append('classId', params.classId);

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getEligibleStaseStudentsService error:', error);
    return null;
  }
}
