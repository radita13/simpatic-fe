import { cookies } from 'next/headers';
import { getAcademicPeriodsService } from '@/services/admin/academic.service';
import AddAcademicPeriodDialog from '@/components/dashboard/admin/academic/AddAcademicPeriodDialog';
import AcademicPeriodTable from '@/components/dashboard/admin/academic/AcademicPeriodTable';

export const metadata = {
  title: 'Periode Akademik Mahasiswa | Admin Dashboard',
};

export default async function AcademicPeriodManagementPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || '';

  const academicPeriods = await getAcademicPeriodsService(token);

  return (
    <div className='flex flex-col gap-6'>
      {/* Top Action Bar */}
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900'>
            Periode Akademik Mahasiswa
          </h1>
          <p className='mt-1 text-sm text-slate-500'>
            Kelola master data batas waktu masuk tahun dan semester mahasiswa
          </p>
        </div>
        <div className='self-start sm:self-auto'>
          <AddAcademicPeriodDialog />
        </div>
      </div>

      <AcademicPeriodTable data={academicPeriods || []} />
    </div>
  );
}
