'use client';

import AddStaseDialog from './AddStaseDialog';
import { CourseOffering } from '@/types/course';

interface StasePageHeaderProps {
  offerings: CourseOffering[];
}

export function StasePageHeader({ offerings }: StasePageHeaderProps) {
  return (
    <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
      <div>
        <h1 className='text-2xl font-black tracking-tight text-slate-900'>
          Stase (Gelombang Rotasi)
        </h1>
        <p className='mt-1 text-sm text-slate-500'>
          Atur gelombang rotasi klinis mahasiswa berdasarkan penawaran mata kuliah.
        </p>
      </div>
      <AddStaseDialog offerings={offerings} />
    </div>
  );
}
