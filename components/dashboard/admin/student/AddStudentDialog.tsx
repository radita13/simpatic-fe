'use client';

import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Controller } from 'react-hook-form';
import { useAddStudentForm } from '@/hooks/admin/student/useStudentForm';
import { AcademicPeriod } from '@/types/student';
import Link from 'next/link';

interface AddStudentDialogProps {
  academicPeriods: AcademicPeriod[];
}

export default function AddStudentDialog({ academicPeriods }: AddStudentDialogProps) {
  const { open, setOpen, isPending, form, onSubmit } = useAddStudentForm(academicPeriods);
  const {
    register,
    control,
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
      <DialogContent className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[700px]'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <UserPlus className='size-5 stroke-[2.5]' />
            </div>
            Tambah Mahasiswa
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='grid grid-cols-1 gap-6 p-6 sm:grid-cols-2'>
            <div className='flex flex-col gap-2'>
              <label htmlFor='nim' className='text-sm font-bold text-slate-700'>
                NIM <span className='text-red-500'>*</span>
              </label>
              <Input
                id='nim'
                placeholder='Masukkan NIM mahasiswa'
                className='h-11 rounded-lg border-slate-200 focus:border-blue-600 focus:ring-blue-600'
                {...register('nim')}
              />
              {errors.nim && <span className='text-xs text-red-500'>{errors.nim.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='name' className='text-sm font-bold text-slate-700'>
                Nama Lengkap <span className='text-red-500'>*</span>
              </label>
              <Input
                id='name'
                placeholder='Masukkan nama lengkap mahasiswa'
                className='h-11 rounded-lg border-slate-200 focus:border-blue-600 focus:ring-blue-600'
                {...register('name')}
              />
              {errors.name && <span className='text-xs text-red-500'>{errors.name.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='academicPeriodId' className='text-sm font-bold text-slate-700'>
                Periode Masuk <span className='text-red-500'>*</span>
              </label>
              <Controller
                control={control}
                name='academicPeriodId'
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <SelectTrigger className='h-11 w-full rounded-lg border-slate-200 focus:border-blue-600 focus:ring-blue-600'>
                      <SelectValue placeholder='Pilih Periode Akademik' />
                    </SelectTrigger>
                    <SelectContent>
                      {academicPeriods?.map((ap) => (
                        <SelectItem key={ap.id} value={ap.id}>
                          {ap.year}/{ap.semester} {ap.isActive ? '(Aktif)' : ''}
                        </SelectItem>
                      ))}
                      {(!academicPeriods || academicPeriods.length === 0) && (
                        <SelectItem value='empty' disabled>
                          Belum ada periode akademik terdaftar
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.academicPeriodId && (
                <span className='text-xs text-red-500'>{errors.academicPeriodId.message}</span>
              )}

              {(!academicPeriods || academicPeriods.length === 0) && (
                <p className='mt-1 rounded-md border border-amber-200 bg-amber-50 p-2 text-xs font-semibold text-amber-600'>
                  ⚠️ Data kosong.{' '}
                  <Link
                    href='/dashboard/admin/academic-periods'
                    className='underline hover:text-amber-700'
                  >
                    Buat Periode Baru
                  </Link>{' '}
                  terlebih dahulu.
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='email' className='text-sm font-bold text-slate-700'>
                Email <span className='text-red-500'>*</span>
              </label>
              <Input
                id='email'
                type='email'
                placeholder='Masukkan email mahasiswa'
                className='h-11 rounded-lg border-slate-200 focus:border-blue-600 focus:ring-blue-600'
                {...register('email')}
              />
              {errors.email && <span className='text-xs text-red-500'>{errors.email.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-bold text-slate-700'>
                Program Studi <span className='text-red-500'>*</span>
              </label>
              <Controller
                control={control}
                name='prodi'
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className='h-11 w-full rounded-lg border-slate-200 focus:border-blue-600 focus:ring-blue-600'>
                      <SelectValue placeholder='Pilih Program Studi' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='D3_KEPERAWATAN'>D3 Keperawatan</SelectItem>
                      <SelectItem value='SARJANA_FARMASI'>S1 Farmasi</SelectItem>
                      <SelectItem value='PENDIDIKAN_PROFESI_NERS'>
                        S1 Keperawatan & Pendidikan Profesi Ners
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.prodi && <span className='text-xs text-red-500'>{errors.prodi.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-bold text-slate-700'>
                Status <span className='text-red-500'>*</span>
              </label>
              <Controller
                control={control}
                name='status'
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className='h-11 w-full rounded-lg border-slate-200 focus:border-blue-600 focus:ring-blue-600'>
                      <SelectValue placeholder='Pilih Status Mahasiswa' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='AKTIF'>Aktif</SelectItem>
                      <SelectItem value='CUTI'>Cuti</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <span className='text-xs text-red-500'>{errors.status.message}</span>
              )}
            </div>
          </div>

          <div className='mt-2 flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 px-6 py-4'>
            <DialogClose asChild>
              <Button
                variant='outline'
                disabled={isPending}
                className='h-10 border-slate-200 px-5 font-bold text-slate-700 hover:bg-slate-100'
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              disabled={isPending}
              className='h-10 bg-blue-600 px-6 font-bold shadow-sm hover:bg-blue-700'
            >
              {isPending ? 'Menyimpan...' : 'Simpan Data'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
