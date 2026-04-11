'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Smile, Building2 } from 'lucide-react';

export default function SummaryCards() {
  return (
    <div className='grid w-full grid-cols-1 gap-6 min-[750px]:grid-cols-3'>
      {/* Total Mahasiswa Card */}
      <Card className='overflow-hidden rounded-2xl border border-slate-200 shadow-xs'>
        <CardContent className='flex flex-col p-6'>
          <div className='flex items-start justify-between gap-4'>
            <div className='min-w-0 flex-1'>
              <p className='mb-2 truncate text-xs font-bold tracking-wider text-slate-500 uppercase'>
                TOTAL MAHASISWA
              </p>
              <div className='flex flex-wrap items-end gap-3'>
                <h3 className='text-4xl font-black text-slate-900'>1,245</h3>
                <div className='mb-1 flex items-center gap-1 rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700'>
                  <TrendingUp className='size-3' />
                  +12%
                </div>
              </div>
              <p className='mt-4 text-xs font-medium text-slate-400'>Aktif</p>
            </div>
            <div className='shrink-0 rounded-full bg-blue-50 p-3 min-[750px]:p-2.5 lg:p-4'>
              <Smile className='size-8 stroke-[1.5] text-blue-200 min-[750px]:size-7 lg:size-10' />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Total Dosen Card */}
      <Card className='overflow-hidden rounded-2xl border border-slate-200 shadow-xs'>
        <CardContent className='flex flex-col p-6'>
          <div className='flex items-start justify-between gap-4'>
            <div className='min-w-0 flex-1'>
              <p className='mb-2 truncate text-xs font-bold tracking-wider text-slate-500 uppercase'>
                TOTAL DOSEN
              </p>
              <div className='flex flex-wrap items-end gap-3'>
                <h3 className='text-4xl font-black text-slate-900'>158</h3>
                <div className='mb-1 flex items-center gap-1 rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700'>
                  <TrendingUp className='size-3' />
                  +2%
                </div>
              </div>
              <p className='mt-4 text-xs font-medium text-slate-400'>Aktif</p>
            </div>
            <div className='shrink-0 rounded-full bg-emerald-50 p-3 min-[750px]:p-2.5 lg:p-4'>
              <Users className='size-8 stroke-[1.5] text-emerald-200 min-[750px]:size-7 lg:size-10' />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hospital Partners Card */}
      <Card className='overflow-hidden rounded-2xl border border-slate-200 shadow-xs'>
        <CardContent className='flex flex-col p-6'>
          <div className='flex items-start justify-between gap-4'>
            <div className='min-w-0 flex-1'>
              <p className='mb-2 truncate text-xs font-bold tracking-wider text-slate-500 uppercase'>
                RUMAH SAKIT
              </p>
              <div className='flex flex-wrap items-end gap-3'>
                <h3 className='text-4xl font-black text-slate-900'>14</h3>
                <div className='mb-1 flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-500'>
                  0%
                </div>
              </div>
              <p className='mt-4 text-xs font-medium text-slate-400'>Terdaftar</p>
            </div>
            <div className='shrink-0 rounded-full bg-purple-50 p-3 min-[750px]:p-2.5 lg:p-4'>
              <Building2 className='size-8 stroke-[1.5] text-purple-200 min-[750px]:size-7 lg:size-10' />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
