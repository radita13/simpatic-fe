import type { Lecturer, GetLecturersParams, LecturerFormData } from '@/types/lecturer';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface RawLecturerUser {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  lecturer?: {
    lecturerCode: string;
    name: string;
  };
  [key: string]: unknown;
}

function flattenLecturer(user: RawLecturerUser): Lecturer {
  return {
    id: user.id,
    email: user.email,
    name: user.lecturer?.name || (user.name as string) || 'Tanpa Nama',
    lecturerCode: user.lecturer?.lecturerCode || (user.lecturerCode as string) || '-',
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function getLecturersService(
  token: string,
  params?: GetLecturersParams,
): Promise<{ data: Lecturer[]; meta: Record<string, unknown> }> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);

    const queryString = searchParams.toString();
    const url = `${API_URL}/api/admin/users/lecturers${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 300, tags: ['lecturers'] },
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error(`Backend returned ${res.status} ${res.statusText}. Body:`, errBody);
      if (res.status === 401) throw new Error('Unauthorized');
      
      try {
        const errJson = JSON.parse(errBody);
        throw new Error(errJson.message || `Gagal mengambil data dosen (${res.status})`);
      } catch {
        throw new Error(`Gagal mengambil data dosen (${res.status})`);
      }
    }

    const json = await res.json();
    
    let processedData: Lecturer[] = [];
    if (json?.data?.data && Array.isArray(json.data.data)) {
      processedData = json.data.data.map((user: RawLecturerUser) => flattenLecturer(user));
    }

    return { data: processedData, meta: json?.data?.meta || {} };
  } catch (error) {
    console.error('getLecturersService error:', error);
    throw error;
  }
}

export async function createLecturerService(
  token: string,
  data: LecturerFormData,
): Promise<Lecturer> {
  try {
    const res = await fetch(`${API_URL}/api/admin/users/lecturers`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal menambahkan dosen');
    }

    return flattenLecturer(json.data as RawLecturerUser);
  } catch (error) {
    console.error('createLecturerService error:', error);
    throw error;
  }
}

export async function updateLecturerService(
  token: string,
  id: string,
  data: LecturerFormData,
): Promise<Lecturer> {
  try {
    const res = await fetch(`${API_URL}/api/admin/users/lecturers/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal mengubah data dosen');
    }

    return flattenLecturer(json.data as RawLecturerUser);
  } catch (error) {
    console.error('updateLecturerService error:', error);
    throw error;
  }
}

export async function deleteLecturerService(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/users/lecturers/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus dosen');
    }

    return true;
  } catch (error) {
    console.error('deleteLecturerService error:', error);
    throw error;
  }
}

export async function restoreLecturerService(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/users/lecturers/${id}/restore`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal memulihkan dosen');
    }

    return true;
  } catch (error) {
    console.error('restoreLecturerService error:', error);
    throw error;
  }
}
