export enum Prodi {
  D3_KEPERAWATAN = 'D3_KEPERAWATAN',
  SARJANA_FARMASI = 'SARJANA_FARMASI',
  PENDIDIKAN_PROFESI_NERS = 'PENDIDIKAN_PROFESI_NERS',
}

export const PRODI_LABELS: Record<Prodi, string> = {
  [Prodi.D3_KEPERAWATAN]: 'D3 Keperawatan',
  [Prodi.SARJANA_FARMASI]: 'Sarjana Farmasi',
  [Prodi.PENDIDIKAN_PROFESI_NERS]: 'Pendidikan Profesi Ners'
};

export interface Class {
  id: string;
  name: string;
  year: number;
  prodi: Prodi;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface GetClassParams {
  page?: number;
  limit?: number;
  search?: string;
  prodi?: Prodi | string;
  year?: number;
  deleted?: boolean;
}

export interface ClassFormData {
  name: string;
  year: number;
  prodi: Prodi | string;
}
