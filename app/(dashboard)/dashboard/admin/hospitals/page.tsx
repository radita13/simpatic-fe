import { Metadata } from 'next';
import { cookies } from 'next/headers';
import HospitalTable from '@/components/dashboard/admin/hospital/HospitalTable';
import AddHospitalDialog from '@/components/dashboard/admin/hospital/AddHospitalDialog';
import { getHospitalsService } from '@/services/admin/hospital.service';
import { Hospital } from '@/types/hospital';

export const metadata: Metadata = {
  title: 'Manajemen Rumah Sakit | SIMPATIK',
  description: 'Kelola data master rumah sakit untuk penempatan stase klinis.',
};

interface HospitalsPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    deleted?: string;
  }>;
}

export default async function HospitalsPage({ searchParams }: HospitalsPageProps) {
  const { page: pageStr, search = '', deleted: deletedStr } = await searchParams;
  const page = parseInt(pageStr || '1', 10);
  const deleted = deletedStr === 'true';

  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  let initialData: { data: Hospital[]; meta: { totalItems: number; totalPages: number } } = {
    data: [],
    meta: {
      totalItems: 0,
      totalPages: 0,
    },
  };

  if (token) {
    const result = await getHospitalsService(token, {
      page,
      search,
      deleted,
      limit: 10,
    });
    if (result) {
      initialData = result;
    }
  }

  return (
    <div className='font-primary flex flex-col gap-6'>
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900'>Rumah Sakit</h1>
          <p className='mt-1 text-sm text-slate-500'>
            Kelola data master rumah sakit mitra untuk penempatan stase rotasi klinis.
          </p>
        </div>
        <AddHospitalDialog />
      </div>

      <div className='mt-2'>
        <HospitalTable initialData={initialData} searchParams={{ page, search, deleted }} />
      </div>
    </div>
  );
}
