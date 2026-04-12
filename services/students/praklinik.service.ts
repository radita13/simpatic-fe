import { ActionResponse } from '@/types/auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface PraKlinikStatus {
  studentId: string;
  avgQuizScore: number;
  avgPcesScore: number;
  finalPraKlinikScore: number;
  praklinikWeight: number;
  threshold: number;
  isPassed: boolean;
  status: 'PASSED' | 'FAILED';
}

export async function getPraKlinikStatus(token: string, academicPeriodId: string): Promise<ActionResponse<PraKlinikStatus>> {
  try {
    const res = await fetch(`${API_URL}/api/student/pra-klinik/status?academicPeriodId=${academicPeriodId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      // In a real app with cookies, fetch will automatically send them if same-origin 
      // or if using credentials: 'include'. Standard Next.js fetch on server usually handles this.
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Gagal memuat status Pra-Klinik');

    return {
      success: true,
      message: 'Status Pra-Klinik berhasil dimuat',
      data: json.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}

export async function getAcademicPeriods(): Promise<ActionResponse<unknown[]>> {
  try {
    // Note: Assuming there is a generic academic periods endpoint or student-specific one
    const res = await fetch(`${API_URL}/api/academic-periods`); 
    const json = await res.json();
    
    if (!res.ok) throw new Error(json.message || 'Gagal memuat periode akademik');
    
    return {
      success: true,
      message: 'Daftar periode akademik berhasil dimuat',
      data: json.data.items || json.data || [],
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}
