'use client';

import { MapPin, Calendar, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface DashboardStatCardsProps {
  stats: {
    currentStase: string;
    currentHospital: string;
    attendanceToday: boolean;
    pendingReports: number;
    quizDeadlineCount: number;
  };
}

export default function DashboardStatCards({ stats }: DashboardStatCardsProps) {
  return (
    <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {/* Attendance Card */}
      <Card className='relative overflow-hidden border-none shadow-md'>
        <div className='bg-brand-primary absolute inset-0 opacity-5'></div>
        <CardHeader className='pb-2'>
          <div className='flex items-center justify-between'>
            <MapPin className='text-brand-primary size-5' />
            {!stats.attendanceToday ? (
              <span className='rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-700 uppercase'>
                Belum Absen
              </span>
            ) : (
              <span className='rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-700 uppercase'>
                Selesai
              </span>
            )}
          </div>
          <CardTitle className='mt-2 text-lg'>Presensi Harian</CardTitle>
          <CardDescription>Lokasimu saat ini harus berada di area RS.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href='/dashboard/students/attendance'>
            <Button className='bg-brand-primary hover:bg-brand-primary/90 w-full rounded-xl text-white'>
              Buka Presensi <ArrowRight className='ml-2 size-4' />
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Current Stase Card */}
      <Card className='border-none shadow-md'>
        <CardHeader className='pb-2'>
          <Calendar className='text-blue-600 size-5' />
          <CardTitle className='mt-2 text-lg'>Stase Aktif</CardTitle>
          <CardDescription>{stats.currentHospital}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col gap-1'>
            <p className='text-sm font-bold text-slate-900'>{stats.currentStase}</p>
            <p className='text-[12px] text-slate-500'>Minggu ke-3 dari 4</p>
          </div>
        </CardContent>
      </Card>

      {/* Academic Card */}
      <Card className='border-none shadow-md'>
        <CardHeader className='pb-2'>
          <BookOpen className='text-purple-600 size-5' />
          <CardTitle className='mt-2 text-lg'>Akademik</CardTitle>
          <CardDescription>Tugas dan Evaluasi</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col gap-3'>
            <div className='flex items-center justify-between'>
              <span className='text-sm text-slate-600'>Quiz Mendatang</span>
              <span className='rounded-md bg-purple-100 px-2 py-0.5 text-xs font-bold text-purple-700'>
                {stats.quizDeadlineCount}
              </span>
            </div>
            <div className='flex items-center justify-between'>
              <span className='text-sm text-slate-600'>Laporan Direvisi</span>
              <span className='rounded-md bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700'>
                {stats.pendingReports}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
