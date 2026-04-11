'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus } from 'lucide-react';
import { useAddLecturerForm } from '@/hooks/admin/lecturer/useLecturerForm';

export default function AddLecturerDialog() {
  const { open, setOpen, isPending, form, onSubmit } = useAddLecturerForm();

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='flex h-10 cursor-pointer items-center gap-2 bg-blue-600 px-5 font-bold text-white shadow-sm hover:bg-blue-700'>
          <UserPlus className='size-4 stroke-3' />
          Tambah
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <DialogHeader className='bg-slate-50 px-6 py-5 pb-5'>
          <DialogTitle className='text-xl font-black tracking-tight text-slate-900'>
            Tambah Dosen Baru
          </DialogTitle>
          <DialogDescription className='mt-1.5 text-sm font-medium text-slate-500'>
            Masukkan data profil dosen baru untuk ditambahkan ke dalam sistem.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='space-y-2.5'>
              <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Dosen <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='name'
                placeholder='Masukkan nama lengkap dosen'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isPending}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='email' className='text-xs font-bold text-slate-700 uppercase'>
                Email <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='email'
                type='email'
                placeholder='dosen@universitas.ac.id'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('email')}
                disabled={isPending}
              />
              {errors.email && (
                <p className='text-sm font-semibold text-red-500'>{errors.email.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='lecturerCode' className='text-xs font-bold text-slate-700 uppercase'>
                Kode Dosen / NIK <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='lecturerCode'
                placeholder='Contoh: LECT-001 / NIK'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('lecturerCode')}
                disabled={isPending}
              />
              {errors.lecturerCode && (
                <p className='text-sm font-semibold text-red-500'>{errors.lecturerCode.message}</p>
              )}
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
              className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700'
              disabled={isPending}
            >
              {isPending ? 'Menyimpan...' : 'Simpan Dosen'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
