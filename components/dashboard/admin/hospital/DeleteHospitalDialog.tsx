'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { deleteHospitalAction } from '@/app/actions/admin/hospital';
import { toast } from 'sonner';

interface DeleteHospitalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: string;
  name: string;
}

export default function DeleteHospitalDialog({
  open,
  onOpenChange,
  id,
  name,
}: DeleteHospitalDialogProps) {
  const [isPending, setIsPending] = useState(false);

  const handleDelete = async () => {
    setIsPending(true);
    try {
      const result = await deleteHospitalAction(id);
      if (result.success) {
        toast.success('Berhasil!', {
          description: `Rumah Sakit ${name} telah dihapus.`,
        });
        onOpenChange(false);
      } else {
        toast.error('Gagal!', {
          description: result.error || 'Terjadi kesalahan saat menghapus data.',
        });
      }
    } catch (error: unknown) {
      toast.error('Gagal!', {
        description:
          error instanceof Error ? error.message : 'Terjadi kesalahan sistem. Silakan coba lagi.',
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <div className='flex flex-col items-center gap-4 px-6 py-8 text-center'>
          <div className='flex size-16 items-center justify-center rounded-full bg-red-50 text-red-600 shadow-sm'>
            <AlertTriangle className='size-8' />
          </div>
          <div className='space-y-2'>
            <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
              Hapus Rumah Sakit?
            </DialogTitle>
            <DialogDescription className='text-sm font-medium text-slate-500'>
              Apakah Anda yakin ingin menghapus{' '}
              <span className='font-bold text-slate-900'>{name}</span>? Data yang dihapus akan
              hilang secara permanen.
            </DialogDescription>
          </div>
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
            onClick={handleDelete}
            variant='destructive'
            className='h-11 w-full cursor-pointer gap-2 font-bold shadow-sm sm:w-auto'
            disabled={isPending}
          >
            {isPending ? (
              'Menghapus...'
            ) : (
              <>
                <Trash2 className='size-4' />
                Ya, Hapus Data
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
