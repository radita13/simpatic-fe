'use client';

import { Pencil } from 'lucide-react';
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
import { Student, AcademicPeriod } from '@/types/student';
import { Controller } from 'react-hook-form';
import { useEditStudentForm } from '@/hooks/admin/student/useStudentForm';

interface EditStudentDialogProps {
  student: Student;
  academicPeriods?: AcademicPeriod[];
}

export default function EditStudentDialog({
  student,
  academicPeriods = [],
}: EditStudentDialogProps) {
  const { open, setOpen, isPending, form, onSubmit } = useEditStudentForm(student);
  const {
    register,
    control,
    formState: { errors },
  } = form;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className='cursor-pointer rounded-md bg-amber-100 p-2 text-amber-600 transition-colors hover:bg-amber-200'>
          <Pencil className='size-5' />
        </button>
      </DialogTrigger>
      <DialogContent className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[700px]'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600'>
              <Pencil className='size-5 stroke-[2.5]' />
            </div>
            Edit Data Mahasiswa
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='grid grid-cols-1 gap-6 p-6 sm:grid-cols-2'>
            <div className='flex flex-col gap-2'>
              <label htmlFor='edit-nim' className='text-sm font-bold text-slate-700'>
                NIM <span className='text-red-500'>*</span>
              </label>
              <Input
                id='edit-nim'
                className='h-11 rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'
                {...register('nim')}
              />
              {errors.nim && <span className='text-xs text-red-500'>{errors.nim.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='edit-name' className='text-sm font-bold text-slate-700'>
                Nama Lengkap <span className='text-red-500'>*</span>
              </label>
              <Input
                id='edit-name'
                className='h-11 rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'
                {...register('name')}
              />
              {errors.name && <span className='text-xs text-red-500'>{errors.name.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='edit-email' className='text-sm font-bold text-slate-700'>
                Email <span className='text-red-500'>*</span>
              </label>
              <Input
                id='edit-email'
                type='email'
                className='h-11 rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'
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
                    <SelectTrigger className='h-11 w-full rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'>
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
                    <SelectTrigger className='h-11 w-full rounded-lg border-slate-200 focus:border-amber-600 focus:ring-amber-600'>
                      <SelectValue placeholder='Pilih Status Mahasiswa' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='AKTIF'>Aktif</SelectItem>
                      <SelectItem value='CUTI'>Cuti</SelectItem>
                      <SelectItem value='LULUS'>Lulus</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <span className='text-xs text-red-500'>{errors.status.message}</span>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='edit-period' className='text-sm font-bold text-slate-700'>
                Periode Akademik
              </label>
              <Input
                id='edit-period'
                disabled
                value={(() => {
                  const ap =
                    student.academicPeriod ||
                    academicPeriods.find((p) => p.id === student.academicPeriodId);
                  return ap ? ap.year.toString() : student.academicPeriodId || '-';
                })()}
                className='h-11 rounded-lg border-slate-200 bg-slate-50 text-slate-500'
              />
              <p className='text-xs text-slate-500'>
                Periode akademik tidak dapat diubah (ReadOnly)
              </p>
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
              className='h-10 bg-amber-600 px-6 font-bold shadow-sm hover:bg-amber-700'
            >
              {isPending ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
