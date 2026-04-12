'use client';

import {
  CheckCircle2,
  XCircle,
  Info,
  BookOpen,
  Award,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { usePraKlinikStatus } from '@/hooks/students/usePraKlinikStatus';
import { cn } from '@/lib/utils/utils';

interface PraKlinikStatusProps {
  academicPeriodId: string;
  token: string;
}

export default function PraKlinikStatus({ academicPeriodId, token }: PraKlinikStatusProps) {
  const { status, isLoading, error } = usePraKlinikStatus(token, academicPeriodId);

  if (isLoading) {
    return (
      <div className='flex h-64 items-center justify-center'>
        <Loader2 className='size-8 animate-spin text-blue-500' />
      </div>
    );
  }

  if (error) {
    return (
      <Card className='overflow-hidden rounded-3xl border-none bg-red-50 shadow-md'>
        <CardContent className='flex flex-col items-center justify-center py-20 text-center'>
          <div className='mb-4 rounded-full border border-red-200 bg-red-100 p-6'>
            <XCircle className='size-12 text-red-500' />
          </div>
          <h3 className='text-xl font-black tracking-tight text-red-900 uppercase'>
            Gagal Memuat Data
          </h3>
          <p className='mt-2 max-w-sm px-6 font-medium text-red-700'>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className='mt-6 rounded-xl bg-red-600 px-6 py-2 font-bold text-white transition-colors hover:bg-red-700'
          >
            Coba Lagi
          </button>
        </CardContent>
      </Card>
    );
  }

  if (!status) {
    return (
      <Card className='overflow-hidden rounded-3xl border-none shadow-md'>
        <CardContent className='flex flex-col items-center justify-center py-20 text-center'>
          <div className='mb-4 rounded-full border border-slate-100 bg-slate-50 p-6'>
            <Info className='size-12 text-slate-300' />
          </div>
          <h3 className='text-xl font-black tracking-tight text-slate-900'>Belum Ada Data</h3>
          <p className='mt-2 max-w-sm px-6 font-medium text-slate-500'>
            Data Pra-Klinik untuk periode ini belum tersedia. Pastikan Anda sudah terdaftar di
            semester yang benar.
          </p>
        </CardContent>
      </Card>
    );
  }

  const isPassed = status.isPassed;

  return (
    <div className='animate-in fade-in slide-in-from-bottom-4 flex flex-col gap-8 duration-500'>
      {/* Main Status Hero */}
      <Card
        className={cn(
          'relative overflow-hidden rounded-3xl border-none shadow-xl transition-all duration-500',
          isPassed
            ? 'bg-linear-to-br from-emerald-500 to-teal-600 text-white'
            : 'bg-linear-to-br from-amber-500 to-orange-600 text-white',
        )}
      >
        {/* Decorative Watermark Icon */}
        <div className='absolute -bottom-8 -left-8 opacity-10 transition-transform duration-700 group-hover:scale-110'>
          <Award className='size-64 -rotate-12' />
        </div>

        <CardContent className='relative z-10 p-8 md:p-10'>
          <div className='flex flex-col justify-between gap-6 md:flex-row md:items-center'>
            <div className='flex flex-col gap-4'>
              <div className='flex w-fit items-center gap-3 rounded-full bg-white/20 px-4 py-1.5 backdrop-blur-md'>
                {isPassed ? (
                  <CheckCircle2 className='size-5' />
                ) : (
                  <AlertCircle className='size-5' />
                )}
                <span className='text-sm font-black tracking-widest uppercase'>
                  Status Kelulusan
                </span>
              </div>
              <h2 className='text-4xl font-black tracking-tighter md:text-5xl'>
                {isPassed ? 'LULUS PRA-KLINIK' : 'BELUM LULUS'}
              </h2>
              <p className='max-w-lg text-lg leading-relaxed font-medium text-white/90'>
                {isPassed
                  ? 'Selamat! Anda telah memenuhi kriteria nilai minimal untuk melanjutkan ke Tahap Klinik (Stase).'
                  : 'Anda belum memenuhi ambang batas nilai minimal (threshold) untuk periode ini. Silakan tingkatkan nilai Quiz dan PCES Anda.'}
              </p>
            </div>

            <div className='flex min-w-[200px] flex-col items-center justify-center rounded-3xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-xl'>
              <span className='mb-1 text-sm font-bold uppercase opacity-80'>Skor Akhir</span>
              <span className='text-6xl font-black tracking-tighter'>
                {status.finalPraKlinikScore.toFixed(2)}
              </span>
              <div className='mt-4 flex items-center gap-2 rounded-full bg-white/20 px-3 py-1'>
                <span className='text-xs font-bold tracking-wider uppercase'>
                  Target: {status.threshold}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Score Breakdown */}
      <div className='grid gap-6 md:grid-cols-2'>
        {/* Quiz Average */}
        <Card className='group overflow-hidden rounded-3xl border-none shadow-md transition-all duration-300 hover:shadow-lg'>
          <CardHeader className='pb-4'>
            <div className='flex items-center justify-between'>
              <div className='rounded-2xl bg-blue-50 p-3 transition-colors group-hover:bg-blue-600 group-hover:text-white'>
                <BookOpen className='size-6' />
              </div>
              <span className='text-xs font-black tracking-widest text-slate-400 uppercase italic'>
                Bobot 50%
              </span>
            </div>
            <CardTitle className='mt-4 text-xl font-black text-slate-900 uppercase'>
              Rata-rata Quiz
            </CardTitle>
            <CardDescription className='font-bold text-slate-500'>
              Nilai kumulatif dari semua mata kuliah.
            </CardDescription>
          </CardHeader>
          <CardContent className='pt-0'>
            <div className='flex flex-col gap-4'>
              <div className='flex items-end justify-between'>
                <span className='text-4xl font-black text-slate-900'>
                  {status.avgQuizScore.toFixed(2)}
                </span>
                <div className='flex items-center gap-1 text-sm font-bold text-blue-600'>
                  <TrendingUp className='size-4' />
                  <span>Aktif</span>
                </div>
              </div>
              <Progress value={status.avgQuizScore} className='h-3 rounded-full bg-slate-100' />
            </div>
          </CardContent>
        </Card>

        {/* PCES Average */}
        <Card className='group overflow-hidden rounded-3xl border-none shadow-md transition-all duration-300 hover:shadow-lg'>
          <CardHeader className='pb-4'>
            <div className='flex items-center justify-between'>
              <div className='rounded-2xl bg-purple-50 p-3 transition-colors group-hover:bg-purple-600 group-hover:text-white'>
                <CheckCircle2 className='size-6' />
              </div>
              <span className='text-xs font-black tracking-widest text-slate-400 uppercase italic'>
                Bobot 50%
              </span>
            </div>
            <CardTitle className='mt-4 text-xl font-black text-slate-900 uppercase'>
              Rata-rata PCES/Logbook
            </CardTitle>
            <CardDescription className='font-bold text-slate-500'>
              Evaluasi SOP dan keterampilan klinis.
            </CardDescription>
          </CardHeader>
          <CardContent className='pt-0'>
            <div className='flex flex-col gap-4'>
              <div className='flex items-end justify-between'>
                <span className='text-4xl font-black text-slate-900'>
                  {status.avgPcesScore.toFixed(2)}
                </span>
                <div className='flex items-center gap-1 text-sm font-bold text-purple-600'>
                  <TrendingUp className='size-4' />
                  <span>Aktif</span>
                </div>
              </div>
              <Progress value={status.avgPcesScore} className='h-3 rounded-full bg-slate-100' />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Details Table & Logic Info */}
      <Card className='overflow-hidden rounded-3xl border-none p-0 shadow-md'>
        <CardHeader className='border-b border-slate-50 bg-slate-50/50 p-6'>
          <CardTitle className='flex items-center gap-2 text-lg font-black text-slate-900 uppercase'>
            <Info className='size-5 text-blue-600' />
            Rincian Kalkulasi
          </CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <div className='overflow-x-auto'>
            <table className='w-full text-left'>
              <thead className='bg-slate-50/30 text-slate-400'>
                <tr>
                  <th className='px-6 py-4 text-[11px] font-black tracking-widest uppercase'>
                    Komponen
                  </th>
                  <th className='px-6 py-4 text-center text-[11px] font-black tracking-widest uppercase'>
                    Nilai
                  </th>
                  <th className='px-6 py-4 text-center text-[11px] font-black tracking-widest uppercase'>
                    Bobot
                  </th>
                  <th className='px-6 py-4 text-right text-[11px] font-black tracking-widest uppercase'>
                    Kontribusi
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-slate-50'>
                <tr>
                  <td className='px-6 py-5'>
                    <div className='flex flex-col'>
                      <span className='text-sm font-black text-slate-900'>Ujian MCQ (Quiz)</span>
                      <span className='text-[11px] font-bold text-slate-400'>
                        Kumulatif seluruh mata kuliah
                      </span>
                    </div>
                  </td>
                  <td className='px-6 py-5 text-center font-bold text-slate-700'>
                    {status.avgQuizScore.toFixed(1)}
                  </td>
                  <td className='px-6 py-5 text-center font-bold text-slate-700'>50%</td>
                  <td className='px-6 py-5 text-right font-black text-slate-900'>
                    {(status.avgQuizScore * 0.5).toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className='px-6 py-5'>
                    <div className='flex flex-col'>
                      <span className='text-sm font-black text-slate-900'>Ujian SOP (PCES)</span>
                      <span className='text-[11px] font-bold text-slate-400'>
                        Evaluasi keterampilan pre-klinik
                      </span>
                    </div>
                  </td>
                  <td className='px-6 py-5 text-center font-bold text-slate-700'>
                    {status.avgPcesScore.toFixed(1)}
                  </td>
                  <td className='px-6 py-5 text-center font-bold text-slate-700'>50%</td>
                  <td className='px-6 py-5 text-right font-black text-slate-900'>
                    {(status.avgPcesScore * 0.5).toFixed(2)}
                  </td>
                </tr>
                <tr className='bg-slate-50/10'>
                  <td
                    colSpan={3}
                    className='px-6 py-5 text-right font-black tracking-widest text-slate-500 uppercase'
                  >
                    Total Skor Akhir
                  </td>
                  <td className='px-6 py-5 text-right'>
                    <span
                      className={cn(
                        'rounded-xl px-4 py-1 text-2xl font-black',
                        isPassed ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700',
                      )}
                    >
                      {status.finalPraKlinikScore.toFixed(2)}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='flex flex-col justify-between gap-4 border-t border-slate-50 bg-blue-50/30 p-6 md:flex-row md:items-center'>
            <div className='flex items-center gap-3'>
              <TrendingUp className='size-5 text-blue-600' />
              <p className='max-w-xl text-[11px] leading-relaxed font-bold text-slate-600 md:text-[13px]'>
                Skor akhir dikontribusikan sebesar{' '}
                <strong>20% (yaitu {status.praklinikWeight.toFixed(2)})</strong> ke dalam nilai
                kelulusan klinis akhir di masa mendatang.
              </p>
            </div>
            <Button
              variant='outline'
              className='h-11 rounded-xl border-slate-200 bg-white font-bold text-slate-600 hover:text-blue-600'
            >
              Lihat Detail Nilai per MK <ChevronRight className='ml-2 size-4' />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
