'use client';

import { useState } from 'react';
import { X, Loader2, Building2, PlusCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { staseGroupSchema, type StaseGroupFormValues } from '@/validators/stase';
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
import { ChevronDown } from 'lucide-react';
import { createStaseGroupAction } from '@/app/actions/admin/stase';
import { Hospital } from '@/types/hospital';

interface AddGroupDialogProps {
  staseId: string;
  hospitals: Hospital[];
}

export default function AddGroupDialog({ staseId, hospitals }: AddGroupDialogProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StaseGroupFormValues>({
    resolver: zodResolver(staseGroupSchema),
    defaultValues: {
      name: '',
      hospitalId: '',
    },
  });

  const onSubmit = async (values: StaseGroupFormValues) => {
    setIsLoading(true);
    try {
      const result = await createStaseGroupAction(staseId, values);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        reset();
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='flex h-10 cursor-pointer items-center gap-2 bg-blue-600 font-bold hover:bg-blue-700'>
          <PlusCircle className='size-4 stroke-3' />
          Tambah Kelompok
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-md gap-0 overflow-hidden rounded-2xl border-none p-0 shadow-2xl'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 px-6 py-6 text-white'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-blue-50'>
                <Building2 className='size-5 text-blue-600' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-slate-700 uppercase'>
                  Tambah Kelompok
                </DialogTitle>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className='rounded-lg p-1 transition-colors hover:bg-white/20'
            >
              <X className='size-5 text-white' />
            </button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='space-y-5 p-6'>
            <div className='space-y-2'>
              <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Kelompok <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='name'
                placeholder='Contoh: Kelompok A Bedah'
                className='h-11 border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-blue-600'
                {...register('name')}
              />
              {errors.name && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className='space-y-2'>
              <Label className='text-xs font-bold text-slate-700 uppercase'>
                Rumah Sakit Mitra <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='hospitalId'
                  className='flex h-11 w-full appearance-none rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 pr-10 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  {...register('hospitalId')}
                  disabled={isLoading}
                >
                  <option value='' disabled>
                    Pilih Rumah Sakit
                  </option>
                  {hospitals.map((hospital) => (
                    <option key={hospital.id} value={hospital.id}>
                      {hospital.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              {errors.hospitalId && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.hospitalId.message}
                </p>
              )}
            </div>
          </div>

          <div className='flex justify-end gap-2 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                onClick={() => setOpen(false)}
                className='h-11 cursor-pointer font-bold text-slate-500'
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              disabled={isLoading}
              className='h-11 cursor-pointer bg-blue-600 font-bold hover:bg-blue-700'
            >
              {isLoading && <Loader2 className='mr-2 size-4 animate-spin' />}
              Simpan Kelompok
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
