import { StaseAssessmentTemplate, CreateStaseTemplateData, UpdateStaseTemplateData } from '@/types/stase';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin`;

// ==========================================
// TEMPLATES
// ==========================================

export async function getStaseTemplatesService(
  token: string,
  params?: { page?: number; limit?: number; search?: string; courseOfferingId?: string; deleted?: boolean }
): Promise<{ data: StaseAssessmentTemplate[]; meta: { totalItems: number; totalPages: number } } | null> {
  try {
    const url = new URL(`${API_BASE_URL}/stase-templates`);
    if (params?.page) url.searchParams.append('page', params.page.toString());
    if (params?.limit) url.searchParams.append('limit', params.limit.toString());
    if (params?.search) url.searchParams.append('search', params.search);
    if (params?.courseOfferingId) url.searchParams.append('courseOfferingId', params.courseOfferingId);
    if (params?.deleted) url.searchParams.append('deleted', 'true');

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) return null;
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
    console.error('getStaseTemplatesService error:', error);
    return null;
  }
}

export async function createStaseTemplateService(token: string, data: CreateStaseTemplateData) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-templates`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal membuat template penilaian');
    return json.data;
  } catch (error) {
    console.error('createStaseTemplateService error:', error);
    throw error;
  }
}

export async function getStaseTemplateDetailService(token: string, id: string): Promise<StaseAssessmentTemplate | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-templates/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getStaseTemplateDetailService error:', error);
    return null;
  }
}

export async function updateStaseTemplateService(token: string, id: string, data: UpdateStaseTemplateData) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-templates/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal memperbarui template');
    return json.data;
  } catch (error) {
    console.error('updateStaseTemplateService error:', error);
    throw error;
  }
}

export async function deleteStaseTemplateService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-templates/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus template');
    }
  } catch (error) {
    console.error('deleteStaseTemplateService error:', error);
    throw error;
  }
}

export async function restoreStaseTemplateService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-templates/${id}/restore`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal memulihkan template');
    }
  } catch (error) {
    console.error('restoreStaseTemplateService error:', error);
    throw error;
  }
}

// ==========================================
// ASPECTS
// ==========================================

export async function createStaseAspectService(token: string, templateId: string, name: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-templates/${templateId}/aspects`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal membuat aspek');
    return json.data;
  } catch (error) {
    console.error('createStaseAspectService error:', error);
    throw error;
  }
}

export async function updateStaseAspectService(token: string, aspectId: string, name: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-aspects/${aspectId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal memperbarui aspek');
    return json.data;
  } catch (error) {
    console.error('updateStaseAspectService error:', error);
    throw error;
  }
}

export async function deleteStaseAspectService(token: string, aspectId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-aspects/${aspectId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus aspek');
    }
  } catch (error) {
    console.error('deleteStaseAspectService error:', error);
    throw error;
  }
}

// ==========================================
// SUB-INDICATORS
// ==========================================

export async function createStaseSubIndicatorService(token: string, aspectId: string, data: { name: string; weight: number }) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-aspects/${aspectId}/sub-indicators`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal membuat sub-indikator');
    return json.data;
  } catch (error) {
    console.error('createStaseSubIndicatorService error:', error);
    throw error;
  }
}

export async function updateStaseSubIndicatorService(token: string, id: string, data: { name?: string; weight?: number }) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-sub-indicators/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal memperbarui sub-indikator');
    return json.data;
  } catch (error) {
    console.error('updateStaseSubIndicatorService error:', error);
    throw error;
  }
}

export async function deleteStaseSubIndicatorService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/stase-sub-indicators/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus sub-indikator');
    }
  } catch (error) {
    console.error('deleteStaseSubIndicatorService error:', error);
    throw error;
  }
}
