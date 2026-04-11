'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const staseData = [
  { name: 'Ilmu Penyakit Dalam', limit: 300, current: 245, color: 'bg-blue-600' },
  { name: 'Ilmu Kesehatan Anak', limit: 300, current: 182, color: 'bg-purple-500' },
  { name: 'Ilmu Bedah', limit: 300, current: 156, color: 'bg-rose-500' },
  { name: 'Obstetri & Ginekologi', limit: 300, current: 128, color: 'bg-amber-500' },
  { name: 'Ilmu Kedokteran Jiwa', limit: 300, current: 94, color: 'bg-teal-500' },
];

export default function StaseDistribution() {
  return (
    <Card className='h-full rounded-2xl border border-slate-200 shadow-xs'>
      <CardHeader className='flex flex-row items-start justify-between pb-6'>
        <div>
          <CardTitle className='text-lg font-bold text-slate-900'>Distribusi Stase</CardTitle>
          <CardDescription className='mt-1 text-sm font-medium text-blue-600'>
            Jumlah mahasiswa per departemen medis
          </CardDescription>
        </div>
        <div className='rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm'>
          Current Semester
        </div>
      </CardHeader>
      <CardContent className='flex flex-col gap-6'>
        {staseData.map((dept) => {
          const percentage = (dept.current / dept.limit) * 100;

          return (
            <div key={dept.name} className='space-y-2'>
              <div className='flex items-end justify-between'>
                <span className='text-sm font-bold text-slate-800'>{dept.name}</span>
                <span className='text-xs font-bold text-blue-600'>{dept.current} Mahasiswa</span>
              </div>
              <div className='h-2.5 w-full overflow-hidden rounded-full bg-slate-100'>
                <div
                  className={`h-full rounded-full ${dept.color}`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
