'use client';

import { useState } from 'react';
import { Trash2, Loader2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { deleteStaseGroupAction } from '@/app/actions/admin/stase';

interface DeleteGroupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groupId: string;
  groupName: string;
  staseId: string;
}

export default function DeleteGroupDialog({
  open,
  onOpenChange,
  groupId,
  groupName,
  staseId,
}: DeleteGroupDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const result = await deleteStaseGroupAction(groupId, staseId);
      if (result.success) {
        toast.success(result.message);
        onOpenChange(false);
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Terjadi kesalahan sistem');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden rounded-2xl border-none p-0 shadow-2xl'>
        <DialogHeader className='border-b border-slate-100 bg-red-100 px-6 py-6 text-left text-white'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-red-200'>
                <Trash2 className='size-5 text-red-600' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
                  Hapus Kelompok
                </DialogTitle>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className='space-y-4 bg-white p-6'>
          <div className='flex items-center gap-4 rounded-xl border border-red-100 bg-red-50/50 p-4'>
            <AlertTriangle className='mt-0.5 size-5 shrink-0 text-red-600' />
            <div className='text-sm'>
              <p className='leading-tight font-bold text-red-900'>Konfirmasi Penghapusan</p>
              <p className='mt-1 leading-relaxed font-medium text-red-700'>
                Menghapus kelompok &quot;
                <span className='font-black italic underline'>{groupName}</span>&quot; akan
                menghapus seluruh daftar plotting mahasiswa di dalamnya.
              </p>
            </div>
          </div>

          <p className='px-1 text-sm leading-relaxed font-bold text-slate-500'>
            Apakah Anda yakin ingin menghapus kelompok ini? Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>

        <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              variant='outline'
              onClick={() => onOpenChange(false)}
              className='h-11 cursor-pointer font-bold text-slate-700'
            >
              Batal
            </Button>
          </DialogClose>
          <Button
            onClick={handleDelete}
            disabled={isLoading}
            className='h-11 cursor-pointer bg-red-600 font-bold text-white hover:bg-red-700'
          >
            {isLoading && <Loader2 className='mr-2 size-4 animate-spin' />}
            Hapus Kelompok
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
