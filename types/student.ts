export type StudentProdi = 'D3_KEPERAWATAN' | 'SARJANA_FARMASI' | 'PENDIDIKAN_PROFESI_NERS';

export type StudentStatus = 'AKTIF' | 'CUTI' | 'LULUS';

export interface AcademicPeriod {
  id: string;
  year: number;
  semester: number;
  isActive: boolean;
  praKlinikThreshold?: number;
}

export interface Student {
  id: string;
  nim: string;
  name: string;
  email: string;
  prodi: StudentProdi;
  status: StudentStatus;
  academicPeriodId: string;
  academicPeriod?: AcademicPeriod;
}

export interface PaginatedStudentsResponse {
  data: Student[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}
