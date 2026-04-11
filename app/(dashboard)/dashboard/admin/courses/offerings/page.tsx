import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCourseOfferingsService } from '@/services/admin/course-offering.service';
import { getCoursesService } from '@/services/admin/course.service';
import { getLecturersService } from '@/services/admin/lecturer.service';
import { getAcademicPeriodsService } from '@/services/admin/academic.service';
import { getClassesService } from '@/services/admin/class.service';
import CourseOfferingPageContent from '@/components/dashboard/admin/course/course-offering/CourseOfferingPageContent';

export const metadata = {
  title: 'Penawaran Mata Kuliah | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CourseOfferingPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;
  const pageParam = typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1';
  const page = parseInt(pageParam) || 1;
  const academicPeriodId = typeof resolvedSearchParams.academicPeriodId === 'string' ? resolvedSearchParams.academicPeriodId : undefined;

  // Fetch all necessary data
  const [offeringsData, coursesData, lecturersRaw, periods, classesData] = await Promise.all([
    getCourseOfferingsService(token, { page, limit: 10, academicPeriodId }),
    getCoursesService(token, { limit: 100 }),
    getLecturersService(token, { limit: 100 }),
    getAcademicPeriodsService(token),
    getClassesService(token, { limit: 100 }),
  ]);

  return (
    <CourseOfferingPageContent
      initialData={offeringsData}
      courses={coursesData?.data || []}
      lecturers={lecturersRaw?.data || []}
      periods={periods || []}
      classes={classesData?.data || []}
      token={token}
      searchParams={{ page, academicPeriodId }}
    />
  );
}
