import { PlottingAssignPayload, PlottingResponse, EligibleClassesResponse } from '@/types/plotting';

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin/plotting`;

export async function getEligibleClassesService(
  token: string,
  studentId: string,
): Promise<{ success: boolean; message: string; data?: EligibleClassesResponse }> {
  try {
    const response = await fetch(`${API_BASE_URL}/eligible-classes/${studentId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 },
    });

    const json = await response.json();
    if (!response.ok) {
      return { success: false, message: json.message || 'Failed to fetch eligible classes' };
    }
    return { success: true, message: 'Success', data: json.data };
  } catch (error) {
    console.error('getEligibleClassesService error:', error);
    return { success: false, message: 'Network error while fetching classes.' };
  }
}

export async function assignStudentClassService(
  token: string,
  payload: PlottingAssignPayload,
): Promise<PlottingResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/assign-student`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const json = await response.json();
    if (!response.ok) {
      return { success: false, message: json.message || 'Failed to assign student' };
    }
    return { success: true, message: json.message || 'Student assigned successfully', data: json.data };
  } catch (error) {
    console.error('assignStudentClassService error:', error);
    return { success: false, message: 'Network error while assigning student.' };
  }
}
