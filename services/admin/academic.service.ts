import { AcademicPeriod } from '@/types/student';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin/academic-periods`;

export async function getAcademicPeriodsService(token: string): Promise<AcademicPeriod[] | null> {
  try {
    const url = new URL(API_BASE_URL);
    url.searchParams.append('limit', '100'); // get all
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 60 },
    });

    if (!response.ok) return null;
    const json = await response.json();

    // Jika backend membungkus dengan object pagination { data: [], meta: {} }
    if (json.data && !Array.isArray(json.data) && Array.isArray(json.data.data)) {
      return json.data.data;
    }

    return Array.isArray(json.data) ? json.data : [];
  } catch (error) {
    console.error('getAcademicPeriods error:', error);
    return null;
  }
}

export async function createAcademicPeriodService(
  token: string,
  data: { year: number; semester: number; isActive?: boolean },
): Promise<{ success: boolean; message: string; data?: AcademicPeriod }> {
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
    return {
      success: response.ok,
      message: json.message || (response.ok ? 'Sukses' : 'Gagal menambahkan periode akademik'),
      data: json.data,
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}

export async function updateAcademicPeriodService(
  token: string,
  id: string,
  data: { year?: number; semester?: number; isActive?: boolean },
): Promise<{ success: boolean; message: string; data?: AcademicPeriod }> {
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
    return {
      success: response.ok,
      message: json.message || (response.ok ? 'Sukses' : 'Gagal mengupdate periode akademik'),
      data: json.data,
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}

export async function deleteAcademicPeriodService(
  token: string,
  id: string,
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const json = await response.json();
    return {
      success: response.ok,
      message: json.message || (response.ok ? 'Sukses' : 'Gagal menghapus periode akademik'),
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}
