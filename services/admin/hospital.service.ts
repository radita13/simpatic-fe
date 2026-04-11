import { Hospital, GetHospitalsParams, CreateHospitalData, UpdateHospitalData } from '@/types/hospital';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin/hospitals`;

export async function getHospitalsService(
  token: string,
  params?: GetHospitalsParams
): Promise<{ data: Hospital[]; meta: { totalItems: number; totalPages: number } } | null> {
  try {
    const url = new URL(API_BASE_URL);
    if (params?.page) url.searchParams.append('page', params.page.toString());
    if (params?.limit) url.searchParams.append('limit', params.limit.toString());
    if (params?.search) url.searchParams.append('search', params.search);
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
      console.error(`getHospitalsService failed: ${response.status} ${response.statusText}`, errorText);
      return null;
    }

    const json = await response.json();

    const items = json?.data?.items || json?.data?.data || (Array.isArray(json?.data) ? json.data : []);
    const totalItems = json?.data?.total || json?.data?.meta?.totalItems || (Array.isArray(items) ? items.length : 0);
    
    const limit = params?.limit || 10;
    const totalPages = json?.data?.meta?.totalPages || Math.ceil(totalItems / limit) || 1;

    return {
      data: Array.isArray(items) ? items : [],
      meta: {
        totalItems,
        totalPages,
      },
    };
  } catch (error) {
    console.error('getHospitalsService error:', error);
    return null;
  }
}

export async function createHospitalService(token: string, data: CreateHospitalData) {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal menambahkan rumah sakit');
    return json.data;
  } catch (error) {
    console.error('createHospitalService error:', error);
    throw error;
  }
}

export async function getHospitalDetailService(token: string, id: string): Promise<Hospital | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`getHospitalDetailService failed: ${response.status}`, errorText);
      return null;
    }

    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getHospitalDetailService error:', error);
    return null;
  }
}

export async function updateHospitalService(token: string, id: string, data: UpdateHospitalData) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal mengubah data rumah sakit');
    return json.data;
  } catch (error) {
    console.error('updateHospitalService error:', error);
    throw error;
  }
}

export async function deleteHospitalService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal menghapus rumah sakit');
    }
  } catch (error) {
    console.error('deleteHospitalService error:', error);
    throw error;
  }
}

export async function restoreHospitalService(token: string, id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}/restore`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      throw new Error(json.message || 'Gagal memulihkan data rumah sakit');
    }
  } catch (error) {
    console.error('restoreHospitalService error:', error);
    throw error;
  }
}
