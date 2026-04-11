export interface Hospital {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface GetHospitalsParams {
  page?: number;
  limit?: number;
  search?: string;
  deleted?: boolean;
}

export interface CreateHospitalData {
  name: string;
  latitude: number;
  longitude: number;
  radius?: number;
}

export interface UpdateHospitalData {
  name?: string;
  latitude?: number;
  longitude?: number;
  radius?: number;
}
