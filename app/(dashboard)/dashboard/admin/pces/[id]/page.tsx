import { cookies } from 'next/headers';
import { redirect, notFound } from 'next/navigation';
import { getPcesTemplateDetailService } from '@/services/admin/pces.service';
import PcesDetailHeader from '@/components/dashboard/admin/pces/detail/PcesDetailHeader';
import PcesDetailInfo from '@/components/dashboard/admin/pces/detail/PcesDetailInfo';
import PcesCategoryList from '@/components/dashboard/admin/pces/detail/PcesCategoryList';

export const metadata = {
  title: 'Detail PCES Template | Admin Dashboard',
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PcesDetailPage({ params }: PageProps) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const template = await getPcesTemplateDetailService(token, id);

  if (!template) {
    notFound();
  }

  return (
    <div className='flex flex-col gap-6 md:gap-8'>
      <PcesDetailHeader title={template.name} minScore={template.minScore} />
      <PcesDetailInfo
        courseName={template.courseOffering?.course?.name || template.courseOfferingId}
        description={template.description || 'Tidak ada deskripsi'}
        createdAt={template.createdAt}
      />
      <PcesCategoryList templateId={template.id} categories={template.categories || []} />
    </div>
  );
}
