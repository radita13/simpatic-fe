import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPcesTemplatesService } from '@/services/admin/pces.service';
import { getCourseOfferingsService } from '@/services/admin/course-offering.service';
import PcesTable from '@/components/dashboard/admin/pces/PcesTable';
import AddPcesTemplateDialog from '@/components/dashboard/admin/pces/AddPcesTemplateDialog';

export const metadata = {
  title: 'Manajemen Template SOP (PCES) | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function PcesTemplatesPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;
  const pageParam = typeof resolvedSearchParams.page === 'string' ? resolvedSearchParams.page : '1';
  const page = parseInt(pageParam) || 1;
  const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';
  const offeringId =
    typeof resolvedSearchParams.courseOfferingId === 'string'
      ? resolvedSearchParams.courseOfferingId
      : undefined;

  // 1. Fetch Templates
  const templatesRaw = await getPcesTemplatesService(token, {
    page,
    limit: 10,
    courseOfferingId: offeringId,
  });

  const templatesData = {
    data: templatesRaw?.items || [],
    meta: {
      totalItems: templatesRaw?.total || 0,
      totalPages: Math.ceil((templatesRaw?.total || 0) / 10) || 1,
    },
  };

  // 2. Fetch Course Offerings for Dialog
  const offeringsData = await getCourseOfferingsService(token, { limit: 100 });
  const offerings =
    offeringsData?.data?.map((o: { id: string; course?: { name: string } }) => ({
      id: o.id,
      courseName: o.course?.name || 'Unnamed Course',
    })) || [];

  return (
    <div className='font-primary flex flex-col gap-8 pb-10'>
      {/* Page Header */}
      <div className='flex flex-col gap-6'>
        <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <h1 className='text-2xl font-black tracking-tight text-slate-900'>
              Manajemen Template SOP (PCES)
            </h1>
            <p className='mt-1 text-sm font-medium text-slate-500'>
              Atur standar kompetensi klinis dan kriteria penilaian prosedur klinis (SOP) untuk mata
              kuliah.
            </p>
          </div>
          <AddPcesTemplateDialog courseOfferings={offerings} />
        </div>
      </div>

      <div className='animate-in fade-in slide-in-from-bottom-2 space-y-6 duration-500'>
        <PcesTable
          initialData={templatesData}
          searchParams={{ page, search, courseOfferingId: offeringId }}
        />
      </div>
    </div>
  );
}
