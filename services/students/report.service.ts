import { ActionResponse } from '@/types/auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export type ReportType = 'LOGBOOK' | 'LAPORAN_INDIVIDU';
export type ReportStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface StaseReport {
  id: string;
  studentId: string;
  staseGroupId: string;
  type: ReportType;
  gdriveUrl: string;
  status: ReportStatus;
  notes: string | null;
  reviewerId: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function submitStaseReport(
  token: string,
  data: {
    staseGroupId: string;
    type: ReportType;
    gdriveUrl: string;
  }
): Promise<ActionResponse<StaseReport>> {
  try {
    const res = await fetch(`${API_URL}/api/student/stase-reports`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
        const json = await res.json().catch(() => ({ message: 'Gagal mengirim laporan' }));
        throw new Error(json.message || 'Gagal mengirim laporan');
    }

    const json = await res.json();
    return {
      success: true,
      message: 'Laporan berhasil dikirimkan',
      data: json.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}

export async function getStudentReports(token: string, staseGroupId?: string): Promise<ActionResponse<StaseReport[]>> {
  try {
    const query = staseGroupId ? `?staseGroupId=${staseGroupId}` : '';
    const res = await fetch(`${API_URL}/api/student/stase-reports${query}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
        const json = await res.json().catch(() => ({ message: 'Gagal memuat daftar laporan' }));
        throw new Error(json.message || 'Gagal memuat daftar laporan');
    }

    const json = await res.json();
    return {
      success: true,
      message: 'Daftar laporan berhasil dimuat',
      data: json.data || [],
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Gagal memuat laporan',
      data: [],
    };
  }
}
