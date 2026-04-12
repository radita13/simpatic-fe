'use client';

import {
  MapPin,
  Navigation,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Map as MapIcon,
  RefreshCcw,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAttendance } from '@/hooks/students/useAttendance';
import { cn } from '@/lib/utils/utils';

interface AttendancePageProps {
  token: string;
}

export default function AttendancePage({ token }: AttendancePageProps) {
  const {
    activeGroup,
    coords,
    distance,
    isLocating,
    isSubmitting,
    currentTime,
    isInRadius,
    getLocation,
    handleAttendance,
  } = useAttendance(token);

  return (
    <div className='space-y-8'>
      {/* Header Info */}
      <div className='flex flex-col gap-2'>
        <h2 className='text-2xl font-black text-slate-900'>Presensi Geolokasi</h2>
        <p className='text-slate-500'>
          Lakukan absensi harian Anda dengan mencocokkan titik koordinat GPS terhadap lokasi Rumah
          Sakit.
        </p>
      </div>

      <div className='grid gap-8 md:grid-cols-3'>
        {/* Main Attendance Module */}
        <Card className='border-none shadow-xl md:col-span-2'>
          <CardHeader className='border-b border-slate-50 bg-white pb-6'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <div className='rounded-lg bg-blue-100 p-2'>
                  <Navigation className='size-5 text-blue-600' />
                </div>
                <div>
                  <CardTitle className='text-lg'>Titik Koordinat</CardTitle>
                  <CardDescription>Status GPS saat ini</CardDescription>
                </div>
              </div>
              <Button
                variant='ghost'
                size='icon'
                onClick={getLocation}
                className='rounded-full hover:bg-slate-100'
                disabled={isLocating}
              >
                {isLocating ? (
                  <Loader2 className='size-4 animate-spin' />
                ) : (
                  <RefreshCcw className='size-4' />
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent className='pt-8'>
            <div className='flex flex-col gap-8'>
              {/* Coordinates Visual */}
              <div className='grid grid-cols-2 gap-4'>
                <div className='rounded-2xl border border-slate-100 bg-slate-50/50 p-4'>
                  <p className='text-[11px] font-bold tracking-wider text-slate-400 uppercase'>
                    Latitude
                  </p>
                  <p className='mt-1 font-mono text-lg font-bold text-slate-700'>
                    {coords?.latitude.toFixed(6) || '---'}
                  </p>
                </div>
                <div className='rounded-2xl border border-slate-100 bg-slate-50/50 p-4'>
                  <p className='text-[11px] font-bold tracking-wider text-slate-400 uppercase'>
                    Longitude
                  </p>
                  <p className='mt-1 font-mono text-lg font-bold text-slate-700'>
                    {coords?.longitude.toFixed(6) || '---'}
                  </p>
                </div>
              </div>

              {/* Status Logic */}
              {!coords ? (
                <div className='flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-12 text-center'>
                  <div className='mb-4 rounded-full bg-slate-100 p-4 text-slate-400'>
                    <MapPin className='size-8' />
                  </div>
                  <h3 className='font-bold text-slate-900'>Lokasi Belum Terdeteksi</h3>
                  <p className='mx-auto mt-1 max-w-[280px] text-sm text-slate-500'>
                    Silakan klik tombol &quot;Dapatkan Lokasi&quot; untuk mulai melakukan presensi.
                  </p>
                  <Button
                    onClick={getLocation}
                    disabled={isLocating}
                    className='mt-6 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200'
                  >
                    {isLocating ? 'Mencari...' : 'Dapatkan Lokasi'}
                  </Button>
                </div>
              ) : (
                <div
                  className={cn(
                    'rounded-2xl border p-6 transition-all duration-300',
                    isInRadius
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-amber-200 bg-amber-50/50',
                  )}
                >
                  <div className='flex items-start gap-4'>
                    <div
                      className={cn(
                        'rounded-xl p-3 shadow-sm',
                        isInRadius ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white',
                      )}
                    >
                      {isInRadius ? (
                        <CheckCircle2 className='size-6' />
                      ) : (
                        <AlertCircle className='size-6' />
                      )}
                    </div>
                    <div className='flex-1'>
                      <h3
                        className={cn(
                          'text-lg font-bold',
                          isInRadius ? 'text-emerald-900' : 'text-amber-900',
                        )}
                      >
                        {isInRadius ? 'Anda di Dalam Area' : 'Berada di Luar Radius'}
                      </h3>
                      <p
                        className={cn(
                          'mt-1 text-sm',
                          isInRadius ? 'text-emerald-700' : 'text-amber-700',
                        )}
                      >
                        {isInRadius
                          ? `Jarak Anda saat ini sekitar ${Math.round(distance || 0)}m dari titik pusat RS.`
                          : `Jarak Anda (${Math.round(distance || 0)}m) melebihi batas radius ${activeGroup?.radius}m.`}
                      </p>
                    </div>
                  </div>

                  <Button
                    disabled={!isInRadius || isSubmitting}
                    onClick={handleAttendance}
                    className={cn(
                      'text-md mt-6 h-12 w-full rounded-xl font-bold shadow-lg transition-all',
                      isInRadius
                        ? 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700'
                        : 'cursor-not-allowed bg-slate-200 text-slate-500 shadow-none',
                    )}
                  >
                    {isSubmitting ? (
                      <Loader2 className='mr-2 size-5 animate-spin' />
                    ) : (
                      'Kirim Presensi Sekarang'
                    )}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Info */}
        <div className='space-y-6'>
          {/* Active Stase Info */}
          <Card className='overflow-hidden border-none shadow-md'>
            <div className='h-1.5 w-full bg-blue-600'></div>
            <CardHeader className='pb-2'>
              <CardDescription className='text-[10px] font-bold tracking-widest text-blue-600 uppercase'>
                Aktif Saat Ini
              </CardDescription>
              <CardTitle className='text-md'>{activeGroup?.staseName || 'Memuat...'}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='mb-4 flex items-center gap-2 text-sm text-slate-600'>
                <MapIcon className='size-4 text-slate-400' />
                {activeGroup?.hospitalName || 'Tanpa Lokasi'}
              </div>
              <div className='flex items-center gap-2 rounded-lg bg-blue-50 p-3'>
                <Info className='size-4 shrink-0 text-blue-600' />
                <p className='text-[11px] font-medium text-blue-700'>
                  Radius RS: <strong>{activeGroup?.radius || 200} meter</strong>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Time Info */}
          <Card className='border-none bg-slate-900 text-white shadow-md'>
            <CardContent className='pt-6'>
              <div className='flex flex-col items-center text-center'>
                <Clock className='mb-3 size-6 text-blue-400' />
                <p className='text-3xl font-black tracking-widest'>
                  {currentTime.toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </p>
                <p className='mt-1 text-[13px] font-medium text-slate-400 capitalize'>
                  {currentTime.toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
