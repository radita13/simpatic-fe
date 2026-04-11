import { Suspense } from 'react';
import { Network } from 'lucide-react';
import { cookies } from 'next/headers';
import PlottingTable from '@/components/dashboard/admin/plotting/PlottingTable';
import { getStudentsService } from '@/services/admin/student.service';

export const metadata = {
  title: 'Plotting Kelas Mahasiswa | SIMPATIC Admin',
  description: 'Manage academic class plotting for students',
};

export default async function PlottingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const awaitedParams = await searchParams;
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || '';

  const studentsRes = await getStudentsService(token, {
    search: awaitedParams.search || '',
    page: 1, // Only client side search for this table or we can keep pagination
    limit: 1000, // Fetch more to ease plotting process or add pagination
  });

interface StudentWithClasses {
  id: string;
  name: string;
  nim: string;
  prodi: string;
  academicPeriod: { year: number };
  studentClasses?: { class: { id: string; name: string } }[] | null;
}

const formattedData = {
  data: (studentsRes?.data || []).map((user) => {
    const student = user as unknown as StudentWithClasses;
    return {
      id: student.id,
      student: {
        id: student.id,
        name: student.name || 'Unknown',
        nim: student.nim || 'Unknown',
        prodi: student.prodi || 'Unknown',
        academicPeriod: student.academicPeriod || { year: new Date().getFullYear() },
      },
      currentClass: student.studentClasses?.[0]?.class
        ? {
            id: student.studentClasses[0].class.id,
            name: student.studentClasses[0].class.name,
          }
        : null,
    };
  }),
    meta: studentsRes?.meta || {
      page: 1,
      limit: 1000,
      total: 0,
      totalPages: 1,
    },
  };
  return (
    <div className='flex flex-col gap-6'>
      <div className='flex w-full flex-col'>
        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>Plotting Kelas</h1>
        <p className='mt-1 text-sm text-slate-500'>
          Kelola penempatan mahasiswa ke dalam kelas sesuai dengan program studi dan tahun angkatan.
        </p>
      </div>

      <div className='flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4'>
        <div className='flex size-10 items-center justify-center rounded-xl bg-blue-600/10'>
          <Network className='size-5 text-blue-600' />
        </div>
        <div>
          <p className='text-sm font-black text-blue-900 uppercase italic'>Panduan Plotting</p>
          <p className='text-xs font-bold text-blue-700'>
            Masing-masing mahasiswa hanya dapat ditempatkan dalam satu kelas. Kelas yang tersedia
            akan otomatis difilter berdasarkan Program Studi & Angkatan.
          </p>
        </div>
      </div>

      <Suspense fallback={<div className='h-64 animate-pulse rounded-3xl bg-slate-100' />}>
        <PlottingTable initialData={formattedData} searchParams={awaitedParams} />
      </Suspense>
    </div>
  );
}
