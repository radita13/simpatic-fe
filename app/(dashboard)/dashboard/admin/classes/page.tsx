import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getClassesService } from '@/services/admin/class.service';
import AddClassDialog from '@/components/dashboard/admin/class/AddClassDialog';
import ClassTable from '@/components/dashboard/admin/class/ClassTable';

export const metadata = {
  title: 'Manajemen Kelas | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ClassesPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;

  const pageParam = typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1';
  const page = parseInt(pageParam) || 1;
  const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';

  // Optional filters (keep if needed, otherwise simplified)
  const prodiFilter = typeof resolvedSearchParams.prodi === 'string' ? resolvedSearchParams.prodi : undefined;
  const yearFilter = typeof resolvedSearchParams.year === 'string' ? parseInt(resolvedSearchParams.year) : undefined;

  const paginatedData = await getClassesService(token, {
    page,
    limit: 10,
    search,
    prodi: prodiFilter,
    year: yearFilter,
  }).catch(() => ({ data: [], meta: { totalItems: 0, totalPages: 1 } }));

  return (
    <div className='flex flex-col gap-6'>
      {/* Top Action Bar */}
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900'>Manajemen Kelas</h1>
          <p className='mt-1 text-sm text-slate-500'>Kelola data kelas, rombongan belajar, dan program studi mahasiswa</p>
        </div>
        <div className='self-start sm:self-auto'>
          <AddClassDialog />
        </div>
      </div>

      <ClassTable 
        initialData={paginatedData} 
        searchParams={{ page, search, prodi: prodiFilter, year: yearFilter }} 
      />
    </div>
  );
}
