'use client';

import { Download, Map, UploadCloud, Users, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const actions = [
  {
    id: 1,
    title: 'Pemetaan\nStase Baru',
    icon: Map,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    id: 2,
    title: 'Impor Data\nMahasiswa',
    icon: UploadCloud,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    id: 3,
    title: 'Penugasan\nDosen',
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    id: 4,
    title: 'Info\nAkreditasi',
    icon: CheckCircle2,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
];

export default function QuickActions() {
  return (
    <div className='mt-6 flex w-full flex-col gap-6'>
      {/* Top right Export Button */}
      <div className='flex justify-end'>
        <Button
          variant='outline'
          className='flex h-11 items-center gap-2 border-slate-200 bg-white px-6 font-bold text-slate-700 shadow-sm hover:bg-slate-50'
        >
          <Download className='size-5' />
          Ekspor Laporan
        </Button>
      </div>

      {/* Action Cards Grid */}
      <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
        {actions.map((action) => (
          <Card
            key={action.id}
            className='group cursor-pointer rounded-2xl border border-slate-200 shadow-xs transition-all hover:border-blue-300 hover:shadow-md'
          >
            <div className='flex items-center gap-4 p-6'>
              <div
                className={`flex size-12 items-center justify-center rounded-xl ${action.bg} transition-transform group-hover:scale-105`}
              >
                <action.icon className={`size-6 ${action.color}`} />
              </div>
              <h3 className='text-sm leading-tight font-bold whitespace-pre-line text-slate-800 transition-colors group-hover:text-blue-600'>
                {action.title}
              </h3>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
