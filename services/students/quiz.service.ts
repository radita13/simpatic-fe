/**
 * Service for managing student quiz interactions
 */

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_URL = `${getBaseUrl()}/api`;

export const QuizService = {
  /**
   * Get available quizzes for a specific course offering
   */
  getAvailableQuizzes: async (token: string, courseOfferingId: string) => {
    try {
      const res = await fetch(
        `${API_URL}/student/quizzes/available?courseOfferingId=${courseOfferingId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: 'include',
        }
      );

      if (!res.ok) {
        return { success: false, message: 'Gagal mengambil daftar kuis' };
      }

      const data = await res.json();
      return data;
    } catch (error) {
      console.error('getAvailableQuizzes error:', error);
      return { success: false, message: 'Terjadi kesalahan sistem' };
    }
  },

  /**
   * Get specific quiz details
   */
  getQuizById: async (token: string, quizId: string) => {
    try {
      const res = await fetch(`${API_URL}/student/quizzes/${quizId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (!res.ok) {
        return { success: false, message: 'Gagal mengambil detail kuis' };
      }

      return await res.json();
    } catch (error) {
      console.error('getQuizById error:', error);
      return { success: false, message: 'Terjadi kesalahan sistem' };
    }
  },

  /**
   * Start a quiz attempt
   */
  startQuiz: async (token: string, quizId: string) => {
    try {
      const res = await fetch(`${API_URL}/student/quizzes/${quizId}/start`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return { 
          success: false, 
          message: errorData.message || 'Gagal memulai kuis' 
        };
      }

      return await res.json();
    } catch (error) {
      console.error('startQuiz error:', error);
      return { success: false, message: 'Terjadi kesalahan sistem' };
    }
  },

  /**
   * Submit quiz answers
   */
  submitQuiz: async (
    token: string,
    attemptId: string,
    answers: { questionId: string; selectedOption?: string; answerText?: string }[]
  ) => {
    try {
      const res = await fetch(`${API_URL}/student/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ answers }),
        credentials: 'include',
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return { 
          success: false, 
          message: errorData.message || 'Gagal mengirim jawaban' 
        };
      }

      return await res.json();
    } catch (error) {
      console.error('submitQuiz error:', error);
      return { success: false, message: 'Terjadi kesalahan sistem' };
    }
  },

  /**
   * Get quiz result details
   */
  getQuizResult: async (token: string, attemptId: string) => {
    try {
      const res = await fetch(`${API_URL}/student/attempts/${attemptId}/result`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (!res.ok) {
        return { success: false, message: 'Gagal mengambil hasil kuis' };
      }

      return await res.json();
    } catch (error) {
      console.error('getQuizResult error:', error);
      return { success: false, message: 'Terjadi kesalahan sistem' };
    }
  },
};
