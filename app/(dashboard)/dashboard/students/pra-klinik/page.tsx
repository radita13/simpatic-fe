import { cookies } from 'next/headers';
import { requireStudent } from '@/lib/dal/auth';
import { getStudentProfile } from '@/services/students/profile.service';
import PraKlinikStatus from '@/components/dashboard/students/pra-klinik/PraKlinikStatus';

export const metadata = {
  title: 'Status Kelulusan Pra-Klinik | SIMPATIC Student',
  description: 'Monitor your pre-clinical evaluation and graduation status.',
};

export default async function PraKlinikPage() {
  await requireStudent();
  
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  
  if (!token) {
    return <div>Unauthorized</div>;
  }

  const profileRes = await getStudentProfile(token);
  const student = profileRes.data;

  return (
    <div className='flex flex-col gap-8'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-3xl font-black tracking-tight text-slate-900 uppercase'>
          Status Kelulusan Pra-Klinik
        </h1>
        <p className='text-slate-500 font-medium'>
          Pantau hasil evaluasi akademik Anda sebelum memasuki tahap Klinik (Stase).
        </p>
      </div>

      {student?.academicPeriodId ? (
        <PraKlinikStatus 
          academicPeriodId={student.academicPeriodId} 
          token={token}
        />
      ) : (
        <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl text-amber-700 font-bold">
          Data periode akademik tidak ditemukan. Silakan hubungi admin.
        </div>
      )}
    </div>
  );
}
