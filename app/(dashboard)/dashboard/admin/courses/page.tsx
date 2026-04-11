import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCoursesService } from '@/services/admin/course.service';
import { getLecturersService } from '@/services/admin/lecturer.service';
import CourseTable from '@/components/dashboard/admin/course/CourseTable';
import AddCourseDialog from '@/components/dashboard/admin/course/AddCourseDialog';

export const metadata = {
  title: 'Manajemen Mata Kuliah | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CoursePage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;
  const pageParam = typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1';
  const page = parseInt(pageParam) || 1;
  const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';

  const coursesData = await getCoursesService(token, { page, limit: 10, search });
  const lecturersRaw = await getLecturersService(token);
  const lecturers = lecturersRaw?.data || [];

  return (
    <div className='font-primary flex flex-col gap-6 font-bold'>
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h1 className='text-3xl font-black tracking-tight text-slate-900'>
            Manajemen Mata Kuliah
          </h1>
          <p className='mt-1 text-sm font-bold text-slate-500'>
            Kelola data master kurikulum dan modul akademik.
          </p>
        </div>
        <AddCourseDialog lecturers={lecturers} />
      </div>

      <div>
        <CourseTable
          initialData={coursesData}
          lecturers={lecturers}
          searchParams={{ page, search }}
        />
      </div>
    </div>
  );
}
