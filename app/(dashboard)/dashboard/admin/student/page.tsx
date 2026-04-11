import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getStudentsService } from '@/services/admin/student.service';
import { getAcademicPeriodsService } from '@/services/admin/academic.service';
import { StudentProdi, StudentStatus } from '@/types/student';
import AddStudentDialog from '@/components/dashboard/admin/student/AddStudentDialog';
import StudentTable from '@/components/dashboard/admin/student/StudentTable';

export const metadata = {
  title: 'Data Mahasiswa | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function StudentManagementPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;

  const pageParam = typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1';
  const page = parseInt(pageParam) || 1;
  const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';
  const prodi = typeof resolvedSearchParams.prodi === 'string' ? resolvedSearchParams.prodi : 'all';
  const status =
    typeof resolvedSearchParams.status === 'string' ? resolvedSearchParams.status : 'all';

  const [paginatedData, academicPeriods] = await Promise.all([
    getStudentsService(token, {
      page,
      limit: 10,
      search,
      prodi: prodi as StudentProdi | 'all',
      status: status as StudentStatus | 'all',
    }),
    getAcademicPeriodsService(token),
  ]);

  return (
    <div className='flex flex-col gap-6'>
      {/* Top Action Bar */}
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-black tracking-tight text-slate-900'>Data Mahasiswa</h1>
          <p className='mt-1 text-sm text-slate-500'>Kelola data dan registrasi mahasiswa baru</p>
        </div>
        <div className='self-start sm:self-auto'>
          <AddStudentDialog academicPeriods={academicPeriods || []} />
        </div>
      </div>

      <StudentTable
        initialData={paginatedData}
        searchParams={{ page, search, prodi, status }}
        academicPeriods={academicPeriods || []}
      />
    </div>
  );
}
