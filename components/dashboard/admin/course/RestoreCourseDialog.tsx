'use client';

import { useTransition } from 'react';
import { Course } from '@/types/course';
import { restoreCourseAction } from '@/app/actions/admin/course';
import { toast } from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ArchiveRestore } from 'lucide-react';

interface RestoreCourseDialogProps {
  course: Course | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function RestoreCourseDialog({
  course,
  open,
  onOpenChange,
}: RestoreCourseDialogProps) {
  const [isPending, startTransition] = useTransition();

  if (!course) return null;

  const handleRestore = () => {
    startTransition(async () => {
      const result = await restoreCourseAction(course.id);
      if (result.success) {
        toast.success(result.message);
        onOpenChange(false);
      } else {
        toast.error('Gagal', { description: result.message });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <div className='flex flex-col items-center justify-center px-6 pt-8 pb-6 text-center'>
          <div className='mb-6 flex size-14 items-center justify-center rounded-full bg-teal-100 ring-8 ring-teal-50'>
            <ArchiveRestore className='size-7 text-teal-600' />
          </div>
          <DialogHeader>
            <DialogTitle className='text-center text-xl font-black tracking-tight text-slate-900'>
              Pulihkan Mata Kuliah?
            </DialogTitle>
            <DialogDescription className='max-w-[300px] text-center text-slate-500'>
              Anda akan memulihkan data mata kuliah ini dari arsip sehingga akan kembali muncul di daftar aktif.
            </DialogDescription>
          </DialogHeader>

          <div className='mt-6 w-full rounded-xl border border-slate-100 bg-slate-50 p-4 text-left'>
            <div className='flex flex-col gap-1.5 text-sm'>
              <div className='flex justify-between'>
                <span className='font-semibold text-slate-500'>Nama MK</span>
                <span className='text-right font-bold text-slate-900'>{course.name}</span>
              </div>
              <div className='flex justify-between'>
                <span className='font-semibold text-slate-500'>Kode</span>
                <span className='text-right font-bold text-slate-900'>{course.code}</span>
              </div>
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              variant='outline'
              className='h-11 cursor-pointer px-6 font-semibold'
            >
              Batal
            </Button>
          </DialogClose>
          <Button
            onClick={handleRestore}
            className='h-11 cursor-pointer bg-teal-600 px-6 font-bold text-white shadow-sm hover:bg-teal-700'
            disabled={isPending}
          >
            {isPending ? 'Memulihkan...' : 'Ya, Pulihkan Data'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
