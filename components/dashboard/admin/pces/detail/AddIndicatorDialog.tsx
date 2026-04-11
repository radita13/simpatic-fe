'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ClipboardList, Plus } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { PcesIndicatorFormValues } from '@/validators/pces';
import { useState } from 'react';

interface AddIndicatorDialogProps {
  form: UseFormReturn<PcesIndicatorFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  categoryName: string;
}

export default function AddIndicatorDialog({ 
  form, 
  onSubmit, 
  isPending,
  categoryName 
}: AddIndicatorDialogProps) {
  const [open, setOpen] = useState(false);
  const { register, formState: { errors } } = form;

  const handleOpenChange = (val: boolean) => {
    if (!val) form.reset();
    setOpen(val);
  };

  const handleFormSubmit = async (e?: React.BaseSyntheticEvent) => {
    await onSubmit(e);
    if (!Object.keys(form.formState.errors).length) {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant='ghost' size='sm' className='h-8 cursor-pointer gap-2 px-3 pl-2 font-bold text-blue-600 hover:bg-blue-50 hover:text-blue-700'>
          <Plus className='size-3.5 stroke-3' />
          Indikator Baru
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-md gap-0 overflow-hidden rounded-2xl p-0'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <ClipboardList className='size-5 stroke-[2.5]' />
            </div>
            Tambah Indikator SOP
          </DialogTitle>
          <p className='mt-1 text-xs font-bold text-slate-400'>
            Kategori: <span className='text-blue-600 uppercase'>{categoryName}</span>
          </p>
        </DialogHeader>

        <form onSubmit={handleFormSubmit}>
          <div className='flex flex-col gap-4 p-6'>
            <div className='space-y-2'>
              <Label htmlFor='indicator-desc' className='text-xs font-bold text-slate-700 uppercase'>
                Deskripsi Tindakan <span className='text-red-500'>*</span>
              </Label>
              <textarea
                id='indicator-desc'
                rows={4}
                className='w-full resize-none rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm leading-relaxed text-slate-700 transition-colors focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600'
                placeholder='Contoh: Petugas mencuci tangan dengan teknik 6 langkah sebelum tindakan.'
                {...register('description')}
                disabled={isPending}
              />
              {errors.description && (
                <p className='text-sm font-semibold text-red-500'>{errors.description.message}</p>
              )}
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                variant='outline'
                className='h-11 border-slate-200 px-6 font-bold text-slate-700 hover:bg-slate-50'
                disabled={isPending}
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              className='h-11 bg-blue-600 px-6 font-bold shadow-sm hover:bg-blue-700'
              disabled={isPending}
            >
              {isPending ? 'Menyimpan...' : 'Simpan Indikator'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
