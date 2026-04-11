import { Student, PaginatedStudentsResponse, StudentStatus, StudentProdi } from '@/types/student';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin/users/students`;

interface GetStudentsParams {
  page?: number;
  limit?: number;
  search?: string;
  prodi?: StudentProdi | 'all';
  status?: StudentStatus | 'all';
}

interface RawStudentUser {
  id: string;
  email: string;
  status: StudentStatus | string;
  student?: {
    nim: string;
    name: string;
    prodi: StudentProdi;
    status: StudentStatus | string;
    academicPeriodId: string;
    academicPeriod?: unknown;
    studentClasses?: unknown[];
  };
  [key: string]: unknown;
}

export async function getStudentsService(
  token: string,
  params?: GetStudentsParams,
): Promise<PaginatedStudentsResponse | null> {
  try {
    const url = new URL(API_BASE_URL);
    if (params?.page) url.searchParams.append('page', params.page.toString());
    if (params?.limit) url.searchParams.append('limit', params.limit.toString());
    if (params?.search) url.searchParams.append('search', params.search);
    if (params?.prodi && params.prodi !== 'all') url.searchParams.append('prodi', params.prodi);
    if (params?.status && params.status !== 'all') url.searchParams.append('status', params.status);

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 }, // For fresh data in dashboard
    });

    if (!response.ok) {
      console.error('Failed to fetch students:', await response.text());
      return null;
    }

    const json = await response.json();

    // Auto-flatten nested student profile for GET response
    if (json?.data?.data && Array.isArray(json.data.data)) {
      json.data.data = json.data.data.map((user: RawStudentUser) => {
        // If the backend returns nested student object instead of flat
        if (user.student) {
          return {
            id: user.id,
            nim: user.student.nim,
            name: user.student.name,
            email: user.email,
            prodi: user.student.prodi,
            status: user.student.status || user.status,
            academicPeriodId: user.student.academicPeriodId,
            academicPeriod: user.student.academicPeriod,
            studentClasses: user.student.studentClasses,
          };
        }
        return user;
      });
    }

    if (json?.data?.meta) {
      json.data.meta = {
        total: json.data.meta.totalItems || 0,
        page: json.data.meta.currentPage || 1,
        limit: json.data.meta.limit || 10,
        totalPages: json.data.meta.totalPages || 1,
      };
    }

    return json.data;
  } catch (error) {
    console.error('getStudents error:', error);
    return null;
  }
}

export async function createStudentService(
  token: string,
  data: Omit<Student, 'id' | 'academicPeriod'>,
): Promise<{ success: boolean; message: string; data?: Student }> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) {
      return { success: false, message: json.message || 'Failed to create student' };
    }
    return { success: true, message: 'Student created successfully', data: json.data };
  } catch (error) {
    console.error('createStudent error:', error);
    return { success: false, message: 'Network error. Please try again.' };
  }
}

export async function updateStudentService(
  token: string,
  id: string,
  data: Partial<Omit<Student, 'id' | 'academicPeriod' | 'academicPeriodId'>>,
): Promise<{ success: boolean; message: string; data?: Student }> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) {
      return { success: false, message: json.message || 'Failed to update student' };
    }
    return { success: true, message: 'Student updated successfully', data: json.data };
  } catch (error) {
    console.error('updateStudent error:', error);
    return { success: false, message: 'Network error. Please try again.' };
  }
}

export async function deleteStudentService(
  token: string,
  id: string,
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const json = await response.json();
    if (!response.ok) {
      return { success: false, message: json.message || 'Failed to delete student' };
    }
    return { success: true, message: 'Student deleted successfully' };
  } catch (error) {
    console.error('deleteStudent error:', error);
    return { success: false, message: 'Network error. Please try again.' };
  }
}

export async function restoreStudentService(
  token: string,
  id: string,
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}/restore`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const json = await response.json();
    if (!response.ok) {
      return { success: false, message: json.message || 'Failed to restore student' };
    }
    return { success: true, message: 'Student restored successfully' };
  } catch (error) {
    console.error('restoreStudent error:', error);
    return { success: false, message: 'Network error. Please try again.' };
  }
}
