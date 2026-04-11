'use client';

import { useState } from 'react';
import { RotateCcw, Loader2, Info } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { restoreStaseTemplateAction } from '@/app/actions/admin/stase';

interface RestoreTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: string;
  name: string;
  onSuccess?: () => void;
}

export default function RestoreTemplateDialog({
  open,
  onOpenChange,
  id,
  name,
  onSuccess,
}: RestoreTemplateDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleRestore = async () => {
    setIsLoading(true);
    try {
      const result = await restoreStaseTemplateAction(id);
      if (result.success) {
        toast.success(result.message);
        onSuccess?.();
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
        <DialogHeader className='bg-slate-50/50 px-6 py-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 backdrop-blur-sm'>
                <RotateCcw className='size-5' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
                  Pulihkan Template
                </DialogTitle>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className='space-y-4 bg-white p-6'>
          <div className='flex items-start gap-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4'>
            <Info className='my-auto size-5 shrink-0 text-blue-600' />
            <div className='text-sm'>
              <p className='leading-tight font-bold text-blue-900 uppercase'>Pulihkan data?</p>
              <p className='mt-1 leading-relaxed font-medium text-blue-700'>
                Anda akan memulihkan template &quot;
                <span className='font-black italic underline'>{name}</span>
                &quot;. Template ini akan muncul kembali di daftar aktif dan dapat digunakan untuk
                penilaian.
              </p>
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
          <DialogClose asChild>
            <Button
              type='button'
              variant='outline'
              onClick={() => onOpenChange(false)}
              className='h-11 cursor-pointer px-6 font-bold'
              disabled={isLoading}
            >
              Batal
            </Button>
          </DialogClose>
          <Button
            onClick={handleRestore}
            disabled={isLoading}
            className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white hover:bg-blue-700'
          >
            {isLoading && <Loader2 className='mr-2 size-4 animate-spin' />}
            Pulihkan Sekarang
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
