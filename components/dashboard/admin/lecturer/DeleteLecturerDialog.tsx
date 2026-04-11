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
import { Lecturer } from '@/types/lecturer';
import { deleteLecturerAction } from '@/app/actions/admin/lecturer';
import { toast } from 'sonner';
import { useTransition } from 'react';

interface DeleteLecturerDialogProps {
  lecturer: Lecturer;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DeleteLecturerDialog({
  lecturer,
  open,
  onOpenChange,
}: DeleteLecturerDialogProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteLecturerAction(lecturer.id);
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
              Hapus Data Dosen?
            </DialogTitle>
            <DialogDescription className='max-w-[300px] text-center text-slate-500'>
              Tindakan ini tidak dapat dibatalkan. Data dosen beserta aksesnya akan dihapus permanen
              dan mungkin memengaruhi mata kuliah terkait.
            </DialogDescription>
          </DialogHeader>

          {/* Lecturer Info Box */}
          <div className='mt-6 w-full rounded-xl border border-slate-100 bg-slate-50 p-4 text-left'>
            <div className='flex flex-col gap-1.5 text-sm'>
              <div className='flex justify-between'>
                <span className='font-semibold text-slate-500'>Nama</span>
                <span className='font-bold text-slate-900'>{lecturer.name}</span>
              </div>
              <div className='flex justify-between'>
                <span className='font-semibold text-slate-500'>Kode/NIK</span>
                <span className='font-bold text-slate-900'>{lecturer.lecturerCode}</span>
              </div>
              <div className='flex justify-between'>
                <span className='font-semibold text-slate-500'>Email</span>
                <span className='font-bold text-slate-900'>{lecturer.email}</span>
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
            {isPending ? 'Menghapus...' : 'Ya, Hapus Dosen'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
