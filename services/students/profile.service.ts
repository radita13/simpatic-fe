import { ActionResponse } from '@/types/auth';
import { Student } from '@/types/student';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function getStudentProfile(token: string): Promise<ActionResponse<Student>> {
  try {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Gagal memuat profil mahasiswa');

    // Note: Based on backend implementation, /me returns the user object with its relations
    // We need to extract the student part if the role is student
    const user = json.data;
    if (user.role === 'STUDENT' && user.student) {
      return {
        success: true,
        message: 'Profil mahasiswa berhasil dimuat',
        data: {
          ...user.student,
          email: user.email,
        },
      };
    }

    return {
      success: false,
      message: 'Profil mahasiswa tidak ditemukan',
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan sistem',
    };
  }
}
