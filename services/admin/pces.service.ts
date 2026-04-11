import { PcesTemplate, GetPcesTemplatesParams, PraKlinikGraduation } from '@/types/pces';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin/pces`;

export async function getPcesTemplatesService(
  token: string,
  params?: GetPcesTemplatesParams
): Promise<{ items: PcesTemplate[]; total: number } | null> {
  try {
    const url = new URL(`${API_BASE_URL}/templates`);
    if (params?.page) url.searchParams.append('page', params.page.toString());
    if (params?.limit) url.searchParams.append('limit', params.limit.toString());
    if (params?.courseOfferingId) url.searchParams.append('courseOfferingId', params.courseOfferingId);
    if (params?.deleted) url.searchParams.append('deleted', 'true');

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getPcesTemplates error:', error);
    return null;
  }
}

export async function getPcesTemplateDetailService(
  token: string,
  id: string
): Promise<PcesTemplate | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/templates/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      console.error(`getPcesTemplateDetail error: Backend returned ${response.status} ${response.statusText}`);
      return null;
    }
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getPcesTemplateDetail fetch error:', error);
    return null;
  }
}

export async function createPcesTemplateService(
  token: string,
  data: { name: string; description?: string; courseOfferingId: string; minScore?: number }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/templates`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to create template');
    return json.data;
  } catch (error) {
    console.error('createPcesTemplateService error:', error);
    throw error;
  }
}

export async function updatePcesTemplateService(
  token: string,
  id: string,
  data: { name?: string; description?: string; minScore?: number }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/templates/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to update template');
    return json.data;
  } catch (error) {
    console.error('updatePcesTemplateService error:', error);
    throw error;
  }
}

export async function deletePcesTemplateService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/templates/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Failed to delete template');
    }
  } catch (error) {
    console.error('deletePcesTemplateService error:', error);
    throw error;
  }
}

export async function restorePcesTemplateService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/templates/${id}/restore`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Failed to restore template');
    }
  } catch (error) {
    console.error('restorePcesTemplateService error:', error);
    throw error;
  }
}

export async function addPcesCategoryService(
  token: string,
  templateId: string,
  data: { name: string; description?: string }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/templates/${templateId}/categories`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to add category');
    return json.data;
  } catch (error) {
    console.error('addPcesCategoryService error:', error);
    throw error;
  }
}

export async function updatePcesCategoryService(
  token: string,
  id: string,
  data: { name?: string; description?: string }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to update category');
    return json.data;
  } catch (error) {
    console.error('updatePcesCategoryService error:', error);
    throw error;
  }
}

export async function deletePcesCategoryService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Failed to delete category');
    }
  } catch (error) {
    console.error('deletePcesCategoryService error:', error);
    throw error;
  }
}

export async function addPcesIndicatorService(
  token: string,
  categoryId: string,
  data: { description: string }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/indicators`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to add indicator');
    return json.data;
  } catch (error) {
    console.error('addPcesIndicatorService error:', error);
    throw error;
  }
}

export async function updatePcesIndicatorService(
  token: string,
  id: string,
  data: { description?: string }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/indicators/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to update indicator');
    return json.data;
  } catch (error) {
    console.error('updatePcesIndicatorService error:', error);
    throw error;
  }
}

export async function deletePcesIndicatorService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/indicators/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Failed to delete indicator');
    }
  } catch (error) {
    console.error('deletePcesIndicatorService error:', error);
    throw error;
  }
}

export async function getEligibleStudentsService(
  token: string,
  courseOfferingId: string
): Promise<PraKlinikGraduation[] | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/eligible-students?courseOfferingId=${courseOfferingId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getEligibleStudents error:', error);
    return null;
  }
}

export async function updatePcesThresholdService(
  token: string,
  data: { academicPeriodId: string; threshold: number }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/threshold`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Failed to update threshold');
    return json.data;
  } catch (error) {
    console.error('updatePcesThresholdService error:', error);
    throw error;
  }
}
