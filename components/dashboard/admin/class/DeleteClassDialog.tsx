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
import { Class } from '@/types/class';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { useDeleteClassForm } from '@/hooks/admin/class/useClassForm';

interface DeleteClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cls: Class | null;
}

export default function DeleteClassDialog({ open, onOpenChange, cls }: DeleteClassDialogProps) {
  const { isPending, onSubmit } = useDeleteClassForm(cls, onOpenChange);

  if (!cls) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <div className='flex flex-col items-center justify-center bg-red-50 p-8 pb-6'>
          <div className='mb-4 flex size-16 items-center justify-center rounded-full bg-red-100 shadow-inner'>
            <AlertTriangle className='size-8 text-red-600' />
          </div>
          <DialogHeader>
            <DialogTitle className='text-center text-xl font-black tracking-tight text-red-950 uppercase'>
              Konfirmasi Hapus
            </DialogTitle>
          </DialogHeader>
        </div>

        <div className='px-6 py-6'>
          <DialogDescription className='text-center text-base font-medium text-slate-600'>
            Anda yakin ingin menghapus kelas{' '}
            <span className='font-bold text-slate-900'>{cls.name}</span>?
            <br />
            Data akan dipindahkan ke tempat sampah dan dapat dipulihkan nanti jika diperlukan.
          </DialogDescription>
        </div>

        <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              variant='outline'
              className='h-11 w-full cursor-pointer font-semibold sm:w-auto'
              disabled={isPending}
            >
              Batal
            </Button>
          </DialogClose>
          <Button
            type='button'
            variant='destructive'
            className='h-11 w-full cursor-pointer gap-2 font-bold shadow-sm sm:w-auto'
            onClick={onSubmit}
            disabled={isPending}
          >
            {isPending ? (
              'Menghapus...'
            ) : (
              <>
                <Trash2 className='size-4' />
                Ya, Hapus Kelas
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
