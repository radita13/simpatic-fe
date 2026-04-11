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
import { Checkbox } from '@/components/ui/checkbox';
import { Edit2, Pencil } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { useAcademicPeriodForm } from '@/hooks/admin/academic/useAcademicPeriodForm';
import { AcademicPeriod } from '@/types/student';

interface EditAcademicPeriodDialogProps {
  period: AcademicPeriod;
}

export default function EditAcademicPeriodDialog({ period }: EditAcademicPeriodDialogProps) {
  const { open, setOpen, isPending, form, onSubmit } = useAcademicPeriodForm({
    initialData: period,
  });

  const {
    register,
    control,
    formState: { errors },
  } = form;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className='cursor-pointer rounded-md bg-amber-100 p-2 text-amber-600 transition-colors hover:bg-amber-200'>
          <Pencil className='size-4' />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[450px]'
      >
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600'>
              <Edit2 className='size-5 stroke-[2.5]' />
            </div>
            Edit Periode
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='flex flex-col gap-6 p-6'>
            <div className='flex flex-col gap-2'>
              <label htmlFor={`year-${period.id}`} className='text-sm font-bold text-slate-700'>
                Tahun Ajaran <span className='text-red-500'>*</span>
              </label>
              <Input
                id={`year-${period.id}`}
                type='number'
                placeholder='Misal: 2024'
                className='h-11 rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'
                {...register('year')}
              />
              {errors.year && <span className='text-xs text-red-500'>{errors.year.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor={`semester-${period.id}`} className='text-sm font-bold text-slate-700'>
                Semester (Ganjil/Genap) <span className='text-red-500'>*</span>
              </label>
              <Input
                id={`semester-${period.id}`}
                type='number'
                min='1'
                max='8'
                placeholder='Misal: 1 (Ganjil) atau 2 (Genap)'
                className='h-11 rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'
                {...register('semester')}
              />
              {errors.semester && (
                <span className='text-xs text-red-500'>{errors.semester.message}</span>
              )}
            </div>

            <div className='flex items-center gap-3 rounded-lg border border-slate-200 p-4'>
              <Controller
                control={control}
                name='isActive'
                render={({ field }) => (
                  <Checkbox
                    id={`active-${period.id}`}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className='size-5 rounded border-slate-300 data-[state=checked]:border-amber-600 data-[state=checked]:bg-amber-600'
                  />
                )}
              />
              <div className='flex flex-col'>
                <label
                  htmlFor={`active-${period.id}`}
                  className='cursor-pointer text-sm font-bold text-slate-700'
                >
                  Jadikan Periode Aktif
                </label>
                <span className='text-xs text-slate-500'>
                  Status periode ini akan diubah menjadi aktif
                </span>
              </div>
            </div>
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
              type='submit'
              className='h-11 cursor-pointer bg-amber-600 px-6 font-bold text-white shadow-sm hover:bg-amber-700'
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
