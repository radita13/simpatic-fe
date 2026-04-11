import { Metadata } from 'next';
import { cookies } from 'next/headers';
import StaseTable from '@/components/dashboard/admin/stase/StaseTable';
import { StasePageHeader } from '@/components/dashboard/admin/stase/StasePageHeader';
import { getStasesService } from '@/services/admin/stase.service';
import { getCourseOfferingsService } from '@/services/admin/course-offering.service';
import { Stase } from '@/types/stase';
import { CourseOffering } from '@/types/course';

export const metadata: Metadata = {
  title: 'Manajemen Stase | SIMPATIK',
  description: 'Kelola gelombang rotasi klinis (stase) mahasiswa.',
};

interface StasePageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    courseOfferingId?: string;
  }>;
}

export default async function StasePage({ searchParams }: StasePageProps) {
  const { page: pageStr, search = '', courseOfferingId = '' } = await searchParams;
  const page = parseInt(pageStr || '1', 10);

  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  let initialData: { data: Stase[]; meta: { totalItems: number; totalPages: number } } = {
    data: [],
    meta: {
      totalItems: 0,
      totalPages: 0,
    },
  };

  let offerings: CourseOffering[] = [];

  if (token) {
    const [staseResult, offeringResult] = await Promise.all([
      getStasesService(token, {
        page,
        search,
        courseOfferingId,
        limit: 10,
      }),
      getCourseOfferingsService(token, { limit: 100 }),
    ]);

    if (staseResult) initialData = staseResult;
    if (offeringResult) offerings = offeringResult.data;
  }

  return (
    <div className='font-primary flex flex-col gap-6'>
      <StasePageHeader offerings={offerings} />

      <div className='mt-2'>
        <StaseTable
          initialData={initialData}
          searchParams={{ page, search, courseOfferingId }}
          offerings={offerings}
        />
      </div>
    </div>
  );
}
