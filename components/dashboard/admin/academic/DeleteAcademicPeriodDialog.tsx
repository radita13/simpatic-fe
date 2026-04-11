'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { deleteAcademicPeriodAction } from '@/app/actions/admin/academic';
import { AcademicPeriod } from '@/types/student';
import { toast } from 'sonner';
import { useState, useTransition } from 'react';

interface DeleteAcademicPeriodDialogProps {
  period: AcademicPeriod;
}

export default function DeleteAcademicPeriodDialog({ period }: DeleteAcademicPeriodDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteAcademicPeriodAction(period.id);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className='cursor-pointer rounded-md bg-red-100 p-2 text-red-600 transition-colors hover:bg-red-200'>
          <Trash2 className='size-4' />
        </button>
      </DialogTrigger>
      <DialogContent className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[450px]'>
        <DialogHeader className='flex flex-col items-center justify-center gap-3 border-b border-slate-100 bg-red-50/30 px-6 py-8 text-center'>
          <div className='flex size-14 items-center justify-center rounded-full bg-red-100 text-red-600 ring-8 ring-red-50'>
            <Trash2 className='size-6 stroke-2' />
          </div>
          <DialogTitle className='text-xl font-black tracking-tight text-slate-900'>
            Hapus Periode Akademik?
          </DialogTitle>
          <DialogDescription className='max-w-[300px] text-center text-slate-500'>
            Tindakan ini tidak dapat dibatalkan. Menghapus periode dapat memengaruhi data mahasiswa
            yang terikat pada periode ini.
          </DialogDescription>
        </DialogHeader>

        <div className='flex flex-col gap-4 p-6'>
          <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
            <div className='flex flex-col gap-1 text-center'>
              <span className='font-bold text-slate-900'>
                {period.year} Semester {period.semester}
              </span>
              <span className='font-mono text-sm text-slate-500'>ID: {period.id}</span>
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
            {isPending ? 'Menghapus...' : 'Ya, Hapus Periode'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
