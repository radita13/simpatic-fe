export const formatProdi = (prodi: string) => {
  switch (prodi) {
    case 'D3_KEPERAWATAN':
      return 'D3 Keperawatan';
    case 'SARJANA_FARMASI':
      return 'S1 Farmasi';
    case 'PENDIDIKAN_PROFESI_NERS':
      return 'Pendidikan Profesi Ners';
    default:
      return prodi;
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'AKTIF':
      return 'bg-emerald-100 text-emerald-700';
    case 'CUTI':
      return 'bg-amber-100 text-amber-700';
    case 'LULUS':
      return 'bg-blue-100 text-blue-700';
    default:
      return 'bg-slate-100 text-slate-700';
  }
};
