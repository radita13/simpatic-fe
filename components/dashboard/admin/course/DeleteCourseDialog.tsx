'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import { Course } from '@/types/course';
import { deleteCourseAction } from '@/app/actions/admin/course';
import { toast } from 'sonner';
import { useTransition } from 'react';

interface DeleteCourseDialogProps {
  course: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DeleteCourseDialog({
  course,
  open,
  onOpenChange,
}: DeleteCourseDialogProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteCourseAction(course.id);
      if (result.success) {
        toast.success(result.message);
        onOpenChange(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <div className='flex flex-col items-center justify-center px-6 pt-8 pb-6 text-center'>
          <div className='mb-6 flex size-14 items-center justify-center rounded-full bg-red-100 ring-8 ring-red-50'>
            <AlertTriangle className='size-7 text-red-600' />
          </div>
          <DialogHeader>
            <DialogTitle className='text-center text-xl font-black tracking-tight text-slate-900'>
              Hapus Mata Kuliah?
            </DialogTitle>
            <DialogDescription className='max-w-[300px] text-center text-slate-500'>
              Tindakan ini tidak dapat dibatalkan. Data mata kuliah beserta aktivitas di dalamnya
              mungkin akan hilang.
            </DialogDescription>
          </DialogHeader>

          {/* Course Info Box */}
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
              <div className='flex justify-between'>
                <span className='font-semibold text-slate-500'>Koordinator</span>
                <span
                  className={`px-2 py-0.5 font-bold text-slate-900 ${course.coordinator?.name ? 'rounded-full bg-red-400' : ''} `}
                >
                  {course.coordinator?.name || '-'}
                </span>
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
            onClick={handleDelete}
            className='h-11 cursor-pointer bg-red-600 px-6 font-bold text-white shadow-sm hover:bg-red-700'
            disabled={isPending}
          >
            {isPending ? 'Menghapus...' : 'Ya, Hapus Mata Kuliah'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
