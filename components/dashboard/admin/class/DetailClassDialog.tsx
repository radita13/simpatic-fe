'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Class, PRODI_LABELS } from '@/types/class';
import {
  School,
  Calendar,
  Clock,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils/utils';

interface DetailClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cls: Class | null;
}

export default function DetailClassDialog({
  open,
  onOpenChange,
  cls,
}: DetailClassDialogProps) {
  if (!cls) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <BookOpen className='size-5 stroke-[2.5]' />
            </div>
            Detail Kelas
          </DialogTitle>
        </DialogHeader>

        <div className='p-6'>
          <div className='mb-6 text-center'>
            <div className='mx-auto flex size-16 items-center justify-center rounded-full bg-slate-100 border border-slate-200'>
              <School className='size-8 text-blue-600' />
            </div>
            <h3 className='mt-3 text-xl font-black text-slate-900 uppercase'>{cls.name}</h3>
            <span
              className={cn(
                'mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold',
                cls.prodi === 'D3_KEPERAWATAN'
                  ? 'bg-blue-100 text-blue-700'
                  : cls.prodi === 'SARJANA_FARMASI'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-purple-100 text-purple-700',
              )}
            >
              {PRODI_LABELS[cls.prodi] || cls.prodi}
            </span>
          </div>

          <div className='space-y-4 rounded-xl border border-slate-100 bg-slate-50/50 p-5'>
            <div>
              <div className='flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase'>
                <Calendar className='size-3.5' />
                Tahun Angkatan
              </div>
              <div className='mt-1 pl-5 text-sm font-semibold text-slate-900'>{cls.year}</div>
            </div>

            <div className='grid grid-cols-2 gap-4 border-t border-slate-200/60 pt-4'>
              <div>
                <div className='flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase'>
                  <Clock className='size-3.5' />
                  Dibuat
                </div>
                <div className='mt-1 pl-5 text-xs font-semibold text-slate-900'>
                  {new Date(cls.createdAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </div>
              </div>

              <div>
                <div className='flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase'>
                  <RotateCcw className='size-3.5' />
                  Diubah
                </div>
                <div className='mt-1 pl-5 text-xs font-semibold text-slate-900'>
                  {new Date(cls.updatedAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='flex justify-end border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              className='h-11 cursor-pointer bg-slate-200 px-6 font-bold text-slate-700 shadow-sm hover:bg-slate-300 w-full sm:w-auto'
            >
              Tutup
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
