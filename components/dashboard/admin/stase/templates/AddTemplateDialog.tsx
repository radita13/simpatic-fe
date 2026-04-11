'use client';

import { useState } from 'react';
import { BookMarked, PlusCircle, ChevronDown } from 'lucide-react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { staseTemplateSchema, type StaseTemplateFormValues } from '@/validators/stase';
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
import { createStaseTemplateAction } from '@/app/actions/admin/stase';
import { CourseOffering } from '@/types/course';

interface AddTemplateDialogProps {
  offerings: CourseOffering[];
}

export default function AddTemplateDialog({ offerings }: AddTemplateDialogProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(staseTemplateSchema),
    defaultValues: {
      name: '',
      weight: 0,
      courseOfferingId: '',
    },
  });

  const onSubmit: SubmitHandler<StaseTemplateFormValues> = async (values) => {
    setIsLoading(true);
    try {
      const result = await createStaseTemplateAction(values);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        reset();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Gagal membuat template');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='flex h-10 cursor-pointer items-center gap-2 bg-blue-600 px-5 font-bold text-white shadow-sm hover:bg-blue-700'>
          <PlusCircle className='size-4 stroke-3' />
          Tambah
        </Button>
      </DialogTrigger>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <BookMarked className='size-5 stroke-[2.5]' />
            </div>
            Tambah Template
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='space-y-2.5'>
              <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Instrumen <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='name'
                placeholder='misal: Ujian Akhir Stase, Logbook'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isLoading}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2.5'>
                <Label
                  htmlFor='courseOfferingId'
                  className='text-xs font-bold text-slate-700 uppercase'
                >
                  Mata Kuliah <span className='text-red-500'>*</span>
                </Label>
                <div className='relative'>
                  <select
                    id='courseOfferingId'
                    className='flex h-11 w-full appearance-none rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 pr-10 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                    {...register('courseOfferingId')}
                    disabled={isLoading}
                  >
                    <option value='' disabled>
                      Pilih Mata Kuliah
                    </option>
                    {Array.isArray(offerings) &&
                      offerings.map((offering) => (
                        <option key={offering.id} value={offering.id}>
                          {offering.course?.name || 'Mata Kuliah'}
                        </option>
                      ))}
                  </select>
                  <ChevronDown className='pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate-400' />
                </div>
                {errors.courseOfferingId && (
                  <p className='text-sm font-semibold text-red-500'>
                    {errors.courseOfferingId.message}
                  </p>
                )}
              </div>

              <div className='space-y-2.5'>
                <Label htmlFor='weight' className='text-xs font-bold text-slate-700 uppercase'>
                  Bobot Nilai (%) <span className='text-red-500'>*</span>
                </Label>
                <Input
                  id='weight'
                  type='number'
                  min='0'
                  max='100'
                  placeholder='0'
                  className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                  {...register('weight', { valueAsNumber: true })}
                  disabled={isLoading}
                />
                {errors.weight && (
                  <p className='text-sm font-semibold text-red-500'>{errors.weight.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                className='h-11 cursor-pointer px-6 font-semibold'
                disabled={isLoading}
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700'
              disabled={isLoading}
            >
              {isLoading ? 'Menyimpan...' : 'Simpan Template'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
