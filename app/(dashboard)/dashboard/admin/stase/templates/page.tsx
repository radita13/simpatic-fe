import { getStaseTemplatesAction } from '@/app/actions/admin/stase';
import { getCourseOfferingsAction } from '@/app/actions/admin/course';
import StaseTemplateTable from '@/components/dashboard/admin/stase/templates/StaseTemplateTable';
import AddTemplateDialog from '@/components/dashboard/admin/stase/templates/AddTemplateDialog';
import { StaseAssessmentTemplate } from '@/types/stase';
import { CourseOffering } from '@/types/course';

export default async function StaseTemplatesPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const templatesResult = await getStaseTemplatesAction(searchParams);
  const offeringsResult = await getCourseOfferingsAction();

  const templates: StaseAssessmentTemplate[] = templatesResult.success ? templatesResult.data : [];
  const meta = templatesResult.success ? templatesResult.meta : { totalItems: 0, totalPages: 1 };
  const offeringsData = offeringsResult.success ? offeringsResult.data : [];
  const offerings: CourseOffering[] = Array.isArray(offeringsData) ? offeringsData : [];

  return (
    <div className='flex flex-col gap-8 pb-10'>
      <div className='flex flex-col gap-2 md:flex-row md:items-center md:justify-between'>
        <div className='flex items-center gap-4'>
          <div className='flex flex-col'>
            <h1 className='text-2xl font-black tracking-tight text-slate-800'>
              Template Instrumen
            </h1>
            <p className='mt-1 text-sm text-slate-500'>
              Kelola Pengaturan & Standar Penilaian Klinik
            </p>
          </div>
        </div>
        <AddTemplateDialog offerings={offerings} />
      </div>

      <StaseTemplateTable initialData={{ data: templates, meta }} searchParams={searchParams} />
    </div>
  );
}
