'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { UserPlus, CheckCircle2, CalendarPlus, ClipboardCheck } from 'lucide-react';

const activities = [
  {
    id: 1,
    icon: UserPlus,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    content: (
      <span>
        <strong>Budi Santoso</strong> telah diploting ke{' '}
        <span className='font-bold text-blue-600'>Ilmu Bedah</span> di RSUD Dr. Soetomo.
      </span>
    ),
    time: '10 menit yang lalu',
  },
  {
    id: 2,
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    content: (
      <span>
        <strong>Dr. Andi memberikan nilai</strong> untuk 12 mahasiswa di Ilmu Penyakit Dalam.
      </span>
    ),
    time: '1 jam yang lalu',
  },
  {
    id: 3,
    icon: CalendarPlus,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    content: <span>Jadwal rotasi klinis diperbarui untuk RS Univ. Airlangga.</span>,
    time: '4 jam yang lalu',
  },
  {
    id: 4,
    icon: ClipboardCheck,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    content: (
      <span>
        <strong>Siti Aminah menyelesaikan evaluasi</strong> untuk stase Ilmu Kesehatan Anak.
      </span>
    ),
    time: 'Kemarin, 15:40',
  },
];

export default function RecentActivity() {
  return (
    <Card className='flex h-full flex-col rounded-2xl border border-slate-200 shadow-xs'>
      <CardHeader className='flex flex-row items-center justify-between pb-6'>
        <CardTitle className='text-lg font-bold text-slate-900'>Aktivitas Terbaru</CardTitle>
        <button className='text-xs font-bold text-blue-600 transition-colors hover:text-blue-700'>
          Lihat Semua
        </button>
      </CardHeader>
      <CardContent className='flex-1'>
        <div className='relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-linear-to-b before:from-transparent before:to-transparent md:before:mx-auto md:before:translate-x-0'>
          {activities.map((activity) => (
            <div key={activity.id} className='relative flex items-start gap-4'>
              <div
                className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full ${activity.iconBg} ring-8 ring-white`}
              >
                <activity.icon className={`size-5 ${activity.iconColor}`} />
              </div>
              <div className='flex flex-col pt-1'>
                <p className='text-sm leading-snug font-medium text-slate-700'>
                  {activity.content}
                </p>
                <span className='mt-1 text-xs font-semibold text-slate-400'>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
