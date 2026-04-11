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
import { Label } from '@/components/ui/label';
import { PlusCircle, ChevronDown, FileText } from 'lucide-react';
import { useAddPcesTemplateForm } from '@/hooks/admin/pces/usePcesTemplate';

interface CourseOfferingDropdown {
  id: string;
  courseName: string;
}

interface AddPcesTemplateDialogProps {
  courseOfferings: CourseOfferingDropdown[];
}

export default function AddPcesTemplateDialog({ courseOfferings }: AddPcesTemplateDialogProps) {
  const { form, open, setOpen, isPending, onSubmit } = useAddPcesTemplateForm();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='flex h-10 cursor-pointer items-center gap-2 bg-blue-600 px-5 font-bold text-white shadow-sm hover:bg-blue-700'>
          <PlusCircle className='size-4 stroke-3' />
          Tambah Template
        </Button>
      </DialogTrigger>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <FileText className='size-5 stroke-[2.5]' />
            </div>
            Tambah Template PCES
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='space-y-2.5'>
              <Label htmlFor='courseOfferingId' className='text-xs font-bold text-slate-700 uppercase'>
                Mata Kuliah Offering <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='courseOfferingId'
                  className='flex h-11 w-full appearance-none rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 pr-10 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  {...register('courseOfferingId')}
                  disabled={isPending}
                >
                  <option value='' disabled>
                    Pilih Mata Kuliah
                  </option>
                  {courseOfferings.map((offering) => (
                    <option key={offering.id} value={offering.id}>
                      {offering.courseName}
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              {errors.courseOfferingId && (
                <p className='text-sm font-semibold text-red-500'>{errors.courseOfferingId.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Template SOP <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='name'
                placeholder='Contoh: SOP Injeksi Intramuskular'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isPending}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='description' className='text-xs font-bold text-slate-700 uppercase'>
                Deskripsi
              </Label>
              <Input
                id='description'
                placeholder='Masukkan deskripsi singkat template'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('description')}
                disabled={isPending}
              />
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='minScore' className='text-xs font-bold text-slate-700 uppercase'>
                Batas Nilai Lulus (0-100)
              </Label>
              <Input
                id='minScore'
                type='number'
                step='0.1'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('minScore', { valueAsNumber: true })}
                disabled={isPending}
              />
              {errors.minScore && (
                <p className='text-sm font-semibold text-red-500'>{errors.minScore.message}</p>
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
              {isPending ? 'Menyimpan...' : 'Simpan Template'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
