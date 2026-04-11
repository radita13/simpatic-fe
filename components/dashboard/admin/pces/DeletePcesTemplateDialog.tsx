'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trash2, AlertTriangle } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deletePcesTemplateAction } from '@/app/actions/admin/pces';
import { toast } from 'sonner';

interface DeletePcesTemplateDialogProps {
  id: string;
}

export default function DeletePcesTemplateDialog({ id }: DeletePcesTemplateDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deletePcesTemplateAction(id);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='icon'
          variant='ghost'
          className='size-9 cursor-pointer rounded-lg bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700'
          title='Hapus Template'
        >
          <Trash2 className='size-5' />
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <div className='flex flex-col items-center justify-center px-6 pt-8 pb-6 text-center'>
          <div className='mb-6 flex size-14 items-center justify-center rounded-full bg-red-100 ring-8 ring-red-50'>
            <AlertTriangle className='size-7 text-red-600' />
          </div>
          <DialogHeader className='items-center'>
            <DialogTitle className='text-center text-xl font-black tracking-tight text-slate-900'>
              Apakah Anda yakin ingin menghapus template PCES?
            </DialogTitle>
            <DialogDescription className='max-w-[350px] text-center text-slate-500'>
              Seluruh kategori, indikator, dan data yang terkait dengan template ini akan ikut
              terhapus permanen.
            </DialogDescription>
          </DialogHeader>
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
            {isPending ? 'Menghapus...' : 'Ya, Hapus Template'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
