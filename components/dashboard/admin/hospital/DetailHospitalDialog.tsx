'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Building2, MapPin, Radius, Calendar } from 'lucide-react';
import { Hospital } from '@/types/hospital';

interface DetailHospitalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hospital: Hospital;
}

export default function DetailHospitalDialog({
  open,
  onOpenChange,
  hospital,
}: DetailHospitalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center gap-3 border-b border-slate-100 bg-white p-6'>
          <div className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
            <Building2 className='size-5' />
          </div>
          <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
            Detail Rumah Sakit
          </DialogTitle>
        </DialogHeader>

        <div className='flex flex-col gap-6 px-6 py-8'>
          {/* Header Info */}
          <div className='flex flex-col gap-1'>
            <h3 className='text-2xl font-black text-slate-900'>{hospital.name}</h3>
            <div className='flex items-center gap-2 text-sm font-bold text-slate-500'>
              <MapPin className='size-4' />
              {hospital.latitude}, {hospital.longitude}
            </div>
          </div>

          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div className='rounded-xl border border-slate-100 bg-slate-50/50 p-4'>
              <div className='mb-1 flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase'>
                <Radius className='size-3' />
                Radius Presensi
              </div>
              <div className='text-lg font-black text-slate-900'>
                {hospital.radius} <span className='text-sm font-bold text-slate-500'>Meter</span>
              </div>
            </div>

            <div className='rounded-xl border border-slate-100 bg-slate-50/50 p-4'>
              <div className='mb-1 flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase'>
                <Calendar className='size-3' />
                Terdaftar Sejak
              </div>
              <div className='text-lg font-black text-slate-900'>
                {new Date(hospital.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </div>
            </div>
          </div>

          <div className='space-y-3'>
            <div className='flex items-center justify-between'>
              <h4 className='text-xs font-black tracking-wider text-slate-700 uppercase'>
                Lokasi Geografis
              </h4>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${hospital.latitude},${hospital.longitude}`}
                target='_blank'
                rel='noopener noreferrer'
                className='text-[10px] font-black text-blue-600 underline-offset-4 hover:underline'
              >
                Buka di Google Maps
              </a>
            </div>
            <div className='aspect-video w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50'>
              <iframe
                title='Lokasi Rumah Sakit'
                width='100%'
                height='100%'
                style={{ border: 0 }}
                loading='lazy'
                allowFullScreen
                src={`https://maps.google.com/maps?q=${hospital.latitude},${hospital.longitude}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              />
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              className='h-11 w-full cursor-pointer rounded-lg bg-slate-900 px-8 font-black text-white shadow-lg shadow-slate-200 transition-all hover:bg-slate-800 sm:w-auto'
            >
              Tutup
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
