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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pencil, Loader2 } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { PcesCategoryFormValues } from '@/validators/pces';
import { useState } from 'react';

interface EditCategoryDialogProps {
  form: UseFormReturn<PcesCategoryFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  category: { id: string; name: string; description?: string | null };
}

export default function EditCategoryDialog({ 
  form, 
  onSubmit, 
  isPending, 
  category 
}: EditCategoryDialogProps) {
  const [open, setOpen] = useState(false);
  const { register, formState: { errors }, reset } = form;

  const handleOpenChange = (val: boolean) => {
    if (val) {
      reset({
        name: category.name,
        description: category.description || '',
      });
    }
    setOpen(val);
  };

  const handleFormSubmit = async (e?: React.BaseSyntheticEvent) => {
    await onSubmit(e);
    // Note: We depend on the parent's logic to close or stay open based on success
    // Simplified: close if no validation errors immediately after
    if (!Object.keys(form.formState.errors).length) {
      // Small timeout to allow transition
      setTimeout(() => setOpen(false), 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className='size-8 cursor-pointer rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600'
        >
          <Pencil className='size-4' />
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-md gap-0 overflow-hidden rounded-2xl p-0'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <Pencil className='size-5 stroke-[2.5]' />
            </div>
            Edit Kategori
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleFormSubmit}>
          <div className='flex flex-col gap-4 p-6'>
            <div className='space-y-2'>
              <Label htmlFor='edit-cat-name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Kategori <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='edit-cat-name'
                placeholder='Contoh: Tahap Pre-Interaksi'
                className='h-11 border-slate-200 bg-slate-50/50 focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isPending}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>
            <div className='space-y-2'>
              <Label htmlFor='edit-cat-desc' className='text-xs font-bold text-slate-700 uppercase'>
                Keterangan (Opsional)
              </Label>
              <Input
                id='edit-cat-desc'
                placeholder='Masukkan keterangan singkat kategori'
                className='h-11 border-slate-200 bg-slate-50/50 focus-visible:ring-blue-600'
                {...register('description')}
                disabled={isPending}
              />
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
              {isPending ? (
                <>
                  <Loader2 className='mr-2 size-4 animate-spin' />
                  Menyimpan...
                </>
              ) : (
                'Simpan Perubahan'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
