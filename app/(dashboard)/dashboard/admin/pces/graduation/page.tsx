import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getEligibleStudentsService } from '@/services/admin/pces.service';
import { getCourseOfferingsService } from '@/services/admin/course-offering.service';
import { getAcademicPeriodsService } from '@/services/admin/academic.service';
import PcesThresholdSection from '@/components/dashboard/admin/pces/PcesThresholdSection';
import EligibleStudentsTable from '@/components/dashboard/admin/pces/EligibleStudentsTable';
import { AcademicPeriod } from '@/types/student';
import { PraKlinikGraduation } from '@/types/pces';
import { CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Kelulusan Tahap Pra-Klinik | Admin Dashboard',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function PcesGraduationPage({ searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/admin/login');
  }

  const resolvedSearchParams = await searchParams;
  const offeringId =
    typeof resolvedSearchParams.courseOfferingId === 'string'
      ? resolvedSearchParams.courseOfferingId
      : undefined;

  // 1. Fetch Course Offerings for Header/Selection if needed (currently for default selection logic)
  const offeringsData = await getCourseOfferingsService(token, { limit: 100 });
  const offerings = offeringsData?.data || [];

  // 2. Fetch Academic Periods for Threshold
  const periods = await getAcademicPeriodsService(token);
  // Get the most recent active period (sorted by year and semester descending)
  const activePeriod = periods
    ?.filter((p: AcademicPeriod) => p.isActive)
    .sort((a: AcademicPeriod, b: AcademicPeriod) => {
      if (a.year !== b.year) return b.year - a.year;
      return b.semester - a.semester;
    })[0];

  // 3. Fetch Eligible Students (if offeringId is selected)
  let eligibleStudents: PraKlinikGraduation[] = [];
  if (offeringId) {
    eligibleStudents = (await getEligibleStudentsService(token, offeringId)) || [];
  } else if (offerings.length > 0) {
    // Default to first offering for monitoring if none selected
    eligibleStudents = (await getEligibleStudentsService(token, offerings[0].id)) || [];
  }

  return (
    <div className='font-primary flex flex-col gap-10 pb-10'>
      {/* Page Header */}
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-black tracking-tight text-slate-900'>
          Kelulusan Tahap Pra-Klinik
        </h1>
        <p className='text-sm font-medium text-slate-500'>
          Monitoring kelulusan mahasiswa berdasarkan ambang batas periode aktif yang ditentukan.
        </p>
      </div>

      <div className='animate-in fade-in slide-in-from-bottom-2 space-y-10 duration-500'>
        {activePeriod ? (
          <PcesThresholdSection
            currentThreshold={activePeriod.praKlinikThreshold || 75.0}
            academicPeriodId={activePeriod.id}
            academicPeriodName={`Tahun Akademik ${activePeriod.year} - Semester ${activePeriod.semester}`}
          />
        ) : (
          <div className='rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/10 p-10 text-center'>
            <p className='font-medium text-slate-500'>
              Tidak ada periode akademik aktif yang ditemukan.
            </p>
          </div>
        )}

        <div className='space-y-6'>
          <div className='flex items-center gap-3'>
            <div className='flex size-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-200/50'>
              <CheckCircle2 className='size-6 stroke-[2.5]' />
            </div>
            <div>
              <h3 className='text-xl font-black text-slate-900'>Monitoring Mahasiswa Lulus</h3>
              <p className='text-sm font-medium text-slate-500'>
                Daftar mahasiswa yang telah melampaui standar kompetensi kelulusan tahap ini.
              </p>
            </div>
          </div>

          <EligibleStudentsTable data={eligibleStudents} />
        </div>
      </div>
    </div>
  );
}
