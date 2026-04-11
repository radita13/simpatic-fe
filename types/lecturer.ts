export interface Lecturer {
  id: string;
  name: string;
  email: string;
  lecturerCode: string;
  createdAt: string;
  updatedAt: string;
}

export interface GetLecturersParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface LecturerFormData {
  name: string;
  email: string;
  lecturerCode: string;
}
