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
import { Pencil, Loader2 } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { PcesIndicatorFormValues } from '@/validators/pces';
import { useState } from 'react';

// Use standard native textarea if custom one is missing/buggy in list
const CustomTextarea = ({ ...props }) => (
  <textarea 
    className='min-h-[120px] w-full rounded-md border border-slate-200 bg-slate-50/50 p-3 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600'
    {...props} 
  />
);

interface EditIndicatorDialogProps {
  form: UseFormReturn<PcesIndicatorFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  indicator: { id: string; description: string };
  categoryName: string;
}

export default function EditIndicatorDialog({ 
  form, 
  onSubmit, 
  isPending, 
  indicator,
  categoryName
}: EditIndicatorDialogProps) {
  const [open, setOpen] = useState(false);
  const { register, formState: { errors }, reset } = form;

  const handleOpenChange = (val: boolean) => {
    if (val) {
      reset({
        description: indicator.description,
      });
    }
    setOpen(val);
  };

  const handleFormSubmit = async (e?: React.BaseSyntheticEvent) => {
    await onSubmit(e);
    if (!Object.keys(form.formState.errors).length) {
      setTimeout(() => setOpen(false), 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className='size-7 cursor-pointer text-slate-300 hover:text-blue-500'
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
            Edit Indikator
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleFormSubmit}>
          <div className='flex flex-col gap-4 p-6'>
            <div className='space-y-2'>
              <Label htmlFor='edit-ind-desc' className='text-xs font-bold text-slate-700 uppercase'>
                Deskripsi Langkah SOP untuk <span className='text-blue-600'>{categoryName}</span>
              </Label>
              <CustomTextarea
                id='edit-ind-desc'
                placeholder='Ubah deskripsi langkah SOP...'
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
