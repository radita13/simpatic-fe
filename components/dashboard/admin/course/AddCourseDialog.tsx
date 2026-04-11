'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BookOpen, Link as LinkIcon, PlusCircle, ChevronDown } from 'lucide-react';
import { useAddCourseForm } from '@/hooks/admin/course/useCourseForm';
import { Lecturer } from '@/types/lecturer';

interface AddCourseDialogProps {
  lecturers: Lecturer[];
}

export default function AddCourseDialog({ lecturers }: AddCourseDialogProps) {
  const { open, setOpen, isPending, form, onSubmit } = useAddCourseForm();

  const {
    register,
    formState: { errors },
  } = form;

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
              <BookOpen className='size-5 stroke-[2.5]' />
            </div>
            Tambah Mata Kuliah
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              <div className='space-y-2.5'>
                <Label htmlFor='code' className='text-xs font-bold text-slate-700 uppercase'>
                  Kode Mata Kuliah <span className='text-red-500'>*</span>
                </Label>
                <Input
                  id='code'
                  placeholder='Contoh: CS101'
                  className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                  {...register('code')}
                  disabled={isPending}
                />
                {errors.code && (
                  <p className='text-sm font-semibold text-red-500'>{errors.code.message}</p>
                )}
              </div>

              <div className='space-y-2.5'>
                <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                  Nama Mata Kuliah <span className='text-red-500'>*</span>
                </Label>
                <Input
                  id='name'
                  placeholder='Contoh: Algoritma'
                  className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                  {...register('name')}
                  disabled={isPending}
                />
                {errors.name && (
                  <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
                )}
              </div>
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='coordinatorId' className='text-xs font-bold text-slate-700 uppercase'>
                Koordinator Mata Kuliah
              </Label>
              <div className='relative'>
                <select
                  id='coordinatorId'
                  className='flex h-11 w-full appearance-none rounded-md border border-slate-200 bg-slate-50/50 px-3 pr-10 py-2 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  {...register('coordinatorId')}
                  disabled={isPending}
                >
                  <option value=''>Pilih Koordinator (Opsional)</option>
                  {lecturers.map((lecturer) => (
                    <option key={lecturer.id} value={lecturer.id}>
                      {lecturer.name} ({lecturer.lecturerCode})
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              {errors.coordinatorId && (
                <p className='text-sm font-semibold text-red-500'>{errors.coordinatorId.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='description' className='text-xs font-bold text-slate-700 uppercase'>
                Deskripsi
              </Label>
              <Input
                id='description'
                placeholder='Penjelasan singkat mata kuliah...'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('description')}
                disabled={isPending}
              />
            </div>

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              <div className='space-y-2.5'>
                <Label
                  htmlFor='lecturerManualUrl'
                  className='flex items-center gap-1 text-xs font-bold text-slate-700 uppercase'
                >
                  <LinkIcon className='size-3' /> Manual Dosen (URL)
                </Label>
                <Input
                  id='lecturerManualUrl'
                  placeholder='https://...'
                  className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                  {...register('lecturerManualUrl')}
                  disabled={isPending}
                />
                {errors.lecturerManualUrl && (
                  <p className='text-sm font-semibold text-red-500'>
                    {errors.lecturerManualUrl.message}
                  </p>
                )}
              </div>

              <div className='space-y-2.5'>
                <Label
                  htmlFor='studentManualUrl'
                  className='flex items-center gap-1 text-xs font-bold text-slate-700 uppercase'
                >
                  <LinkIcon className='size-3' /> Manual Mhs (URL)
                </Label>
                <Input
                  id='studentManualUrl'
                  placeholder='https://...'
                  className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                  {...register('studentManualUrl')}
                  disabled={isPending}
                />
                {errors.studentManualUrl && (
                  <p className='text-sm font-semibold text-red-500'>
                    {errors.studentManualUrl.message}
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
              {isPending ? 'Menyimpan...' : 'Simpan Mata Kuliah'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
