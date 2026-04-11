import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { getStaseDetailService } from '@/services/admin/stase.service';
import { getHospitalsService } from '@/services/admin/hospital.service';
import StaseGroupList from '@/components/dashboard/admin/stase/StaseGroupList';
import { StaseDetailHeader } from '@/components/dashboard/admin/stase/StaseDetailHeader';

export const metadata: Metadata = {
  title: 'Detail Stase | SIMPATIK',
};

interface StaseDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function StaseDetailPage({ params }: StaseDetailPageProps) {
  const { id } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) return notFound();

  const [stase, hospitalsResult] = await Promise.all([
    getStaseDetailService(token, id),
    getHospitalsService(token, { limit: 100 }),
  ]);

  if (!stase) return notFound();

  const hospitals = hospitalsResult?.data || [];

  return (
    <div className='font-primary flex flex-col gap-8'>
      <StaseDetailHeader id={id} stase={stase} hospitals={hospitals} />

      {/* Group List Section */}
      <div className='flex flex-col gap-4'>
        <div className='flex items-center justify-between border-b border-slate-200 pb-2'>
          <h2 className='text-lg font-black text-slate-400 uppercase'>Daftar Kelompok Klinik</h2>
          <span className='rounded-full bg-blue-100 px-3 py-1 text-xs font-black text-blue-700'>
            {stase.staseGroups?.length || 0} Kelompok
          </span>
        </div>

        <StaseGroupList stase={stase} hospitals={hospitals} />
      </div>
    </div>
  );
}
