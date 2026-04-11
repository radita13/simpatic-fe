'use client';

import { useState, useEffect } from 'react';
import { Pencil, Loader2, Calendar } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { staseSchema, type StaseFormValues } from '@/validators/stase';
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
import { updateStaseAction } from '@/app/actions/admin/stase';
import { Stase } from '@/types/stase';
import { CourseOffering } from '@/types/course';


interface EditStaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  stase: Stase;
  offerings: CourseOffering[];
}

export default function EditStaseDialog({ open, onOpenChange, stase }: EditStaseDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StaseFormValues>({
    resolver: zodResolver(staseSchema),
    defaultValues: {
      name: stase.name,
      startDate: stase.startDate.split('T')[0],
      endDate: stase.endDate.split('T')[0],
    },
  });

  // Reset form when stase changes
  useEffect(() => {
    if (stase) {
      reset({
        name: stase.name,
        startDate: stase.startDate.split('T')[0],
        endDate: stase.endDate.split('T')[0],
      });
    }
  }, [stase, reset]);

  const onSubmit = async (values: StaseFormValues) => {
    setIsLoading(true);
    try {
      const result = await updateStaseAction(stase.id, values);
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
        <DialogHeader className='bg-slate-50/50 px-6 py-6 text-white'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 backdrop-blur-sm'>
                <Pencil className='size-5' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
                  Edit Stase
                </DialogTitle>
              </div>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='space-y-5 p-6'>
            <div className='space-y-2'>
              <Label htmlFor='name' className='text-xs font-black text-slate-700 uppercase'>
                Nama Stase <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='name'
                className='h-11 border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-amber-500'
                {...register('name')}
              />
              {errors.name && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className='space-y-2 opacity-70'>
              <Label className='text-xs font-black text-slate-700 uppercase'>
                Mata Kuliah (Read Only)
              </Label>
              <div className='h-11 rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-bold text-slate-600'>
                {stase.courseOffering?.course.name}
              </div>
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
                onClick={() => onOpenChange(false)}
                className='h-11 cursor-pointer px-6 font-semibold'
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              disabled={isLoading}
              className='h-11 cursor-pointer bg-amber-500 px-6 font-semibold text-white hover:bg-amber-600'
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
