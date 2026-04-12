import { ActionResponse } from '@/types/auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface StudentAttendance {
  id: string;
  studentId: string;
  staseGroupId: string;
  latitude: number;
  longitude: number;
  date: string;
}

export interface AttendanceStatus {
  hasAttendedToday: boolean;
  lastAttendance?: StudentAttendance;
  activeStaseGroup?: {
    id: string;
    staseName: string;
    hospitalName: string;
    radius: number;
    latitude: number;
    longitude: number;
  };
}

export async function submitAttendance(
  token: string,
  data: {
    staseGroupId: string;
    latitude: number;
    longitude: number;
  }
): Promise<ActionResponse<StudentAttendance>> {
  try {
    const res = await fetch(`${API_URL}/api/student/attendance`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
        const json = await res.json().catch(() => ({ message: 'Gagal mengirim presensi' }));
        throw new Error(json.message || 'Gagal mengirim presensi');
    }

    const json = await res.json();
    return {
      success: true,
      message: 'Presensi berhasil dikirim',
      data: json.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}

export async function getAttendanceHistory(token: string, staseGroupId?: string): Promise<ActionResponse<StudentAttendance[]>> {
  try {
    const query = staseGroupId ? `?staseGroupId=${staseGroupId}` : '';
    const res = await fetch(`${API_URL}/api/student/attendance${query}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
        const json = await res.json().catch(() => ({ message: 'Gagal memuat riwayat presensi' }));
        throw new Error(json.message || 'Gagal memuat riwayat presensi');
    }

    const json = await res.json();
    return {
      success: true,
      message: 'Riwayat presensi berhasil dimuat',
      data: json.data || [],
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Gagal memuat riwayat',
      data: [],
    };
  }
}

export async function getActiveStaseGroup(token: string): Promise<ActionResponse<AttendanceStatus['activeStaseGroup']>> {
  try {
    const res = await fetch(`${API_URL}/api/student/stase-enrollments/active`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    // Handle non-JSON or error responses gracefully
    if (!res.ok) {
        if (res.status === 404) {
            return {
                success: false,
                message: 'Informasi stase aktif tidak tersedia (404)',
                data: undefined
            };
        }
        const json = await res.json().catch(() => ({ message: 'Gagal mendapatkan data stase aktif' }));
        throw new Error(json.message || 'Gagal mendapatkan data stase aktif');
    }
    
    const json = await res.json();
    return {
      success: true,
      message: 'Stase aktif ditemukan',
      data: json.data,
    };
  } catch (error) {
      console.error('getActiveStaseGroup error:', error);
      return {
          success: false,
          message: error instanceof Error ? error.message : 'Gagal mendapatkan data stase aktif',
          data: undefined
      };
  }
}
