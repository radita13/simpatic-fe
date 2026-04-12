const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:5000';
};

const API_BASE_URL = `${getBaseUrl()}/api/admin/course-offerings`;

export async function getCourseOfferingsService(
  token: string,
  params?: { page?: number; limit?: number; academicPeriodId?: string }
) {
  try {
    const url = new URL(API_BASE_URL);
    if (params?.page) url.searchParams.append('page', params.page.toString());
    if (params?.limit) url.searchParams.append('limit', params.limit.toString());
    if (params?.academicPeriodId) url.searchParams.append('academicPeriodId', params.academicPeriodId);

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) return null;
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('getCourseOfferings error:', error);
    return null;
  }
}

export async function createCourseOfferingService(
  token: string,
  data: { courseId: string; academicPeriodId: string }
) {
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
    if (!response.ok) throw new Error(json.message || 'Gagal membuat penawaran mata kuliah');
    return json.data;
  } catch (error) {
    console.error('createCourseOffering error:', error);
    throw error;
  }
}

export async function assignLecturerToOfferingService(
  token: string,
  data: { courseOfferingId: string; lecturerId: string; isPic: boolean }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/assign-lecturer`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal menugaskan dosen');
    return json.data;
  } catch (error) {
    console.error('assignLecturer error:', error);
    throw error;
  }
}

export async function assignClassToOfferingService(
  token: string,
  data: { courseOfferingId: string; classId: string }
) {
  try {
    const response = await fetch(`${API_BASE_URL}/assign-class`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal menugaskan kelas');
    return json.data;
  } catch (error) {
    console.error('assignClass error:', error);
    throw error;
  }
}

export async function removeLecturerFromOfferingService(
  token: string,
  offeringId: string,
  lecturerId: string
) {
  try {
    const response = await fetch(`${API_BASE_URL}/${offeringId}/lecturers/${lecturerId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || 'Gagal menghapus penugasan dosen');
    return json.data;
  } catch (error) {
    console.error('removeLecturer error:', error);
    throw error;
  }
}
