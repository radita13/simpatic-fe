'use client';

import { useState } from 'react';
import { Loader2, Layers, Calendar, PlusCircle, ChevronDown } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { staseSchema, type StaseFormValues } from '@/validators/stase';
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
import { createStaseAction } from '@/app/actions/admin/stase';
import { CourseOffering } from '@/types/course';


interface AddStaseDialogProps {
  offerings: CourseOffering[];
}

export default function AddStaseDialog({ offerings }: AddStaseDialogProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StaseFormValues>({
    resolver: zodResolver(staseSchema),
    defaultValues: {
      name: '',
      courseOfferingId: '',
      startDate: '',
      endDate: '',
    },
  });

  const onSubmit = async (values: StaseFormValues) => {
    setIsLoading(true);
    try {
      const result = await createStaseAction(values);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        reset();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Gagal membuat stase');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='flex h-11 cursor-pointer items-center gap-2 bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700'>
          <PlusCircle className='size-4 stroke-3' />
          Tambah Stase
        </Button>
      </DialogTrigger>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <Layers className='size-5 stroke-[2.5]' />
            </div>
            Tambah Stase
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='space-y-5 bg-white p-6'>
            <div className='space-y-2'>
              <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Stase <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <Input
                  id='name'
                  placeholder='Contoh: Stase Bedah'
                  className='h-11 border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-blue-600'
                  {...register('name')}
                />
              </div>
              {errors.name && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className='space-y-2'>
              <Label className='text-xs font-black text-slate-700 uppercase'>
                Mata Kuliah (Offering) <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='courseOfferingId'
                  className='flex h-11 w-full appearance-none rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 pr-10 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  {...register('courseOfferingId')}
                  disabled={isLoading}
                >
                  <option value='' disabled>
                    Pilih Offering...
                  </option>
                  {Array.isArray(offerings) &&
                    offerings.map((offering) => (
                      <option key={offering.id} value={offering.id}>
                        {offering.course.name} ({offering.academicPeriod.year} -{' '}
                        {offering.academicPeriod.semester === 1 ? 'Ganjil' : 'Genap'})
                      </option>
                    ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              {errors.courseOfferingId && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.courseOfferingId.message}
                </p>
              )}
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='startDate' className='text-xs font-black text-slate-700 uppercase'>
                  Tanggal Mulai <span className='text-red-500'>*</span>
                </Label>
                <div className='relative'>
                  <Calendar className='absolute top-3 left-3 size-4 text-slate-400' />
                  <Input
                    id='startDate'
                    type='date'
                    className='h-11 border-slate-200 bg-slate-50/50 pl-10 focus:bg-white'
                    {...register('startDate')}
                  />
                </div>
                {errors.startDate && (
                  <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                    {errors.startDate.message}
                  </p>
                )}
              </div>
              <div className='space-y-2'>
                <Label htmlFor='endDate' className='text-xs font-black text-slate-700 uppercase'>
                  Tanggal Selesai <span className='text-red-500'>*</span>
                </Label>
                <div className='relative'>
                  <Calendar className='absolute top-3 left-3 size-4 text-slate-400' />
                  <Input
                    id='endDate'
                    type='date'
                    className='h-11 border-slate-200 bg-slate-50/50 pl-10 focus:bg-white'
                    {...register('endDate')}
                  />
                </div>
                {errors.endDate && (
                  <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                onClick={() => setOpen(false)}
                className='h-11 cursor-pointer px-6 font-semibold'
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              disabled={isLoading}
              className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700'
            >
              {isLoading && <Loader2 className='mr-2 size-4 animate-spin' />}
              Simpan Stase
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
