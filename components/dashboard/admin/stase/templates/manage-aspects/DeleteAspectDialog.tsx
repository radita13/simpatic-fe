'use client';

import { Trash2, AlertTriangle, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface DeleteAspectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  onConfirm: () => Promise<void>;
  isLoading: boolean;
}

export default function DeleteAspectDialog({
  open,
  onOpenChange,
  name,
  onConfirm,
  isLoading,
}: DeleteAspectDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden rounded-2xl border-none p-0 shadow-2xl'>
        <DialogHeader className='bg-red-100 px-6 py-6 text-left'>
          <div className='flex items-center gap-3'>
            <div className='flex size-10 items-center justify-center rounded-xl bg-red-200'>
              <Trash2 className='size-5 text-red-600' />
            </div>
            <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
              Hapus Aspek
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className='space-y-4 bg-white p-6'>
          <div className='flex items-start gap-4 rounded-xl border border-red-100 bg-red-50/50 p-4'>
            <AlertTriangle className='my-auto size-5 shrink-0 text-red-600' />
            <div className='text-sm'>
              <p className='leading-tight font-bold text-red-900 uppercase'>Apakah Anda yakin?</p>
              <p className='mt-1 leading-relaxed font-medium text-red-700'>
                Menghapus aspek &quot;<span className='font-black italic underline'>{name}</span>
                &quot; akan menghapus seluruh sub-indikator di dalamnya secara permanen.
              </p>
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              variant='outline'
              className='h-11 cursor-pointer px-6 font-bold'
              disabled={isLoading}
            >
              Batal
            </Button>
          </DialogClose>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className='h-11 cursor-pointer bg-red-600 px-6 font-bold text-white hover:bg-red-700'
          >
            {isLoading && <Loader2 className='mr-2 size-4 animate-spin' />}
            Hapus Aspek
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
