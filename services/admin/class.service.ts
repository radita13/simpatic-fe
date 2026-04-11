import type { Class, GetClassParams, ClassFormData } from '@/types/class';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function getClassesService(
  token: string,
  params?: GetClassParams,
): Promise<{ data: Class[]; meta: Record<string, unknown> }> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.prodi) searchParams.append('prodi', params.prodi);
    if (params?.year) searchParams.append('year', params.year.toString());
    if (params?.deleted) searchParams.append('deleted', 'true');

    const queryString = searchParams.toString();
    const url = `${API_URL}/api/admin/classes${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      if (res.status === 401) throw new Error('Unauthorized');
      
      try {
        const errJson = JSON.parse(errBody);
        throw new Error(errJson.message || `Gagal mengambil data kelas (${res.status})`);
      } catch {
        throw new Error(`Gagal mengambil data kelas (${res.status})`);
      }
    }

    const json = await res.json();
    return { data: json?.data?.data || [], meta: json?.data?.meta || {} };
  } catch (error) {
    console.error('getClassesService error:', error);
    throw error;
  }
}

export async function createClassService(
  token: string,
  data: ClassFormData,
): Promise<Class> {
  try {
    const res = await fetch(`${API_URL}/api/admin/classes`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal menambahkan kelas');
    }

    return json.data;
  } catch (error) {
    console.error('createClassService error:', error);
    throw error;
  }
}

export async function updateClassService(
  token: string,
  id: string,
  data: ClassFormData,
): Promise<Class> {
  try {
    const res = await fetch(`${API_URL}/api/admin/classes/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal mengubah kelas');
    }

    return json.data;
  } catch (error) {
    console.error('updateClassService error:', error);
    throw error;
  }
}

export async function deleteClassService(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/classes/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus kelas');
    }

    return true;
  } catch (error) {
    console.error('deleteClassService error:', error);
    throw error;
  }
}

export async function restoreClassService(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/classes/${id}/restore`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal memulihkan kelas');
    }

    return true;
  } catch (error) {
    console.error('restoreClassService error:', error);
    throw error;
  }
}
