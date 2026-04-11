import type { Course, GetCoursesParams, CourseFormData, CourseOffering } from '@/types/course';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function getCoursesService(
  token: string,
  params?: GetCoursesParams,
): Promise<{ data: Course[]; meta: Record<string, unknown> }> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.deleted !== undefined) searchParams.append('deleted', params.deleted.toString());

    const queryString = searchParams.toString();
    const url = `${API_URL}/api/admin/courses${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      if (res.status === 401) throw new Error('Unauthorized');
      throw new Error('Gagal mengambil data mata kuliah');
    }

    const json = await res.json();
    return { data: json?.data?.data || [], meta: json?.data?.meta || {} };
  } catch (error) {
    console.error('getCoursesService error:', error);
    throw error;
  }
}

export async function createCourseService(token: string, data: CourseFormData): Promise<Course> {
  try {
    const payload = {
      ...data,
      coordinatorId: data.coordinatorId || null,
    };

    const res = await fetch(`${API_URL}/api/admin/courses`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal menambahkan mata kuliah');
    }

    return json.data;
  } catch (error) {
    console.error('createCourseService error:', error);
    throw error;
  }
}

export async function updateCourseService(
  token: string,
  id: string,
  data: CourseFormData,
): Promise<Course> {
  try {
    const payload = {
      ...data,
      coordinatorId: data.coordinatorId || null,
    };

    const res = await fetch(`${API_URL}/api/admin/courses/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal mengubah mata kuliah');
    }

    return json.data;
  } catch (error) {
    console.error('updateCourseService error:', error);
    throw error;
  }
}

export async function deleteCourseService(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/courses/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus mata kuliah');
    }

    return true;
  } catch (error) {
    console.error('deleteCourseService error:', error);
    throw error;
  }
}

export async function restoreCourseService(token: string, id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/courses/${id}/restore`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal memulihkan mata kuliah');
    }

    return true;
  } catch (error) {
    console.error('restoreCourseService error:', error);
    throw error;
  }
}

export async function getCourseOfferingsService(token: string): Promise<CourseOffering[]> {
  try {
    const res = await fetch(`${API_URL}/api/admin/course-offerings`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Gagal mengambil data penawaran mata kuliah');
    }

    const items = json?.data?.items || json?.data?.data || (Array.isArray(json?.data) ? json.data : []);
    return Array.isArray(items) ? items : [];
  } catch (error) {
    console.error('getCourseOfferingsService error:', error);
    return [];
  }
}
