/**
 * Service for managing student course offerings (Enrollments)
 */

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_URL = `${getBaseUrl()}/api`;

export const OfferingService = {
  /**
   * Get active course offerings for the current student
   */
  getActiveOfferings: async (token: string) => {
    try {
      const res = await fetch(`${API_URL}/student/course-offerings/active`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (!res.ok) {
        return { success: false, message: 'Gagal mengambil daftar mata kuliah' };
      }

      const data = await res.json();
      return data; // Returns { success: true, data: [...] }
    } catch (error) {
      console.error('getActiveOfferings error:', error);
      return { success: false, message: 'Terjadi kesalahan sistem' };
    }
  },
};
