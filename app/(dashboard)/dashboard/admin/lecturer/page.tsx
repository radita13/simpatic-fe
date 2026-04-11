import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getLecturersService } from '@/services/admin/lecturer.service';
import AddLecturerDialog from '@/components/dashboard/admin/lecturer/AddLecturerDialog';
import LecturerTable from '@/components/dashboard/admin/lecturer/LecturerTable';

export const metadata = {
  title: 'Data Dosen | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function LecturerManagementPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;

  const pageParam = typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1';
  const page = parseInt(pageParam) || 1;
  const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';

  const paginatedData = await getLecturersService(token, {
    page,
    limit: 10,
    search,
  });

  return (
    <div className='flex flex-col gap-6'>
      {/* Top Action Bar */}
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900'>Data Dosen</h1>
          <p className='mt-1 text-sm text-slate-500'>Kelola data dan informasi profil dosen</p>
        </div>
        <div className='self-start sm:self-auto'>
          <AddLecturerDialog />
        </div>
      </div>

      <LecturerTable initialData={paginatedData} searchParams={{ page, search }} />
    </div>
  );
}
