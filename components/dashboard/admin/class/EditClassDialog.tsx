'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Class, PRODI_LABELS } from '@/types/class';
import { ChevronDown, Pencil } from 'lucide-react';
import { useEditClassForm } from '@/hooks/admin/class/useClassForm';

interface EditClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cls: Class | null;
}

export default function EditClassDialog({ open, onOpenChange, cls }: EditClassDialogProps) {
  const { form, isPending, onSubmit } = useEditClassForm(cls, open, onOpenChange);
  const {
    register,
    formState: { errors },
  } = form;

  if (!cls) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600'>
              <Pencil className='size-5' />
            </div>
            Edit Data Kelas
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='space-y-2.5'>
              <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Kelas <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='name'
                placeholder='Masukkan nama kelas'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isPending}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='prodi' className='text-xs font-bold text-slate-700 uppercase'>
                Program Studi <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='prodi'
                  className='flex h-11 w-full appearance-none rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 pr-10 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  {...register('prodi')}
                  disabled={isPending}
                >
                  <option value='' disabled>
                    Pilih Program Studi
                  </option>
                  {Object.entries(PRODI_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              {errors.prodi && (
                <p className='text-sm font-semibold text-red-500'>{errors.prodi.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='year' className='text-xs font-bold text-slate-700 uppercase'>
                Tahun Angkatan <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='year'
                type='number'
                min='2000'
                max='2100'
                placeholder='Masukkan tahun angkatan'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('year', { valueAsNumber: true })}
                disabled={isPending}
              />
              {errors.year && (
                <p className='text-sm font-semibold text-red-500'>{errors.year.message}</p>
              )}
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                className='h-11 cursor-pointer px-6 font-semibold'
                disabled={isPending}
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700'
              disabled={isPending}
            >
              {isPending ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
