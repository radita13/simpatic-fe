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
import { Label } from '@/components/ui/label';
import { PlusCircle, BookOpen, ChevronDown } from 'lucide-react';
import { useCourseOffering } from '@/hooks/admin/course/useCourseOffering';
import { Course } from '@/types/course';
import { AcademicPeriod } from '@/types/student';
import { useState } from 'react';

interface AddCourseOfferingDialogProps {
  courses: Course[];
  periods: AcademicPeriod[];
  token: string;
}

export default function AddCourseOfferingDialog({
  courses,
  periods,
  token,
}: AddCourseOfferingDialogProps) {
  const { open, setOpen, isPending, createOffering } = useCourseOffering();
  const [courseId, setCourseId] = useState('');
  const [academicPeriodId, setAcademicPeriodId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseId || !academicPeriodId) return;
    createOffering(token, { courseId, academicPeriodId });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='flex h-10 cursor-pointer items-center gap-2 bg-blue-600 px-5 font-bold text-white shadow-sm hover:bg-blue-700'>
          <PlusCircle className='size-4 stroke-3' />
          Offering MK
        </Button>
      </DialogTrigger>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <BookOpen className='size-5 stroke-[2.5]' />
            </div>
            Offering Mata Kuliah
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className='flex flex-col gap-6 px-6 py-8'>
            <div className='space-y-3'>
              <Label
                htmlFor='courseId'
                className='text-xs font-black tracking-wider text-slate-700 uppercase'
              >
                Pilih Mata Kuliah <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='courseId'
                  className='flex h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2 pr-10 text-sm font-bold shadow-xs transition-all focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  disabled={isPending}
                  required
                >
                  <option value='' disabled>
                    Pilih Mata Kuliah
                  </option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.name} ({course.code})
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              <p className='text-[10px] font-bold text-slate-400 uppercase'>
                PILIH MATA KULIAH DARI DAFTAR MASTER KURIKULUM
              </p>
            </div>

            <div className='space-y-3'>
              <Label
                htmlFor='academicPeriodId'
                className='text-xs font-black tracking-wider text-slate-700 uppercase'
              >
                Pilih Periode Akademik <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='academicPeriodId'
                  className='flex h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2 pr-10 text-sm font-bold shadow-xs transition-all focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  value={academicPeriodId}
                  onChange={(e) => setAcademicPeriodId(e.target.value)}
                  disabled={isPending}
                  required
                >
                  <option value='' disabled>
                    Pilih Periode
                  </option>
                  {periods.map((period) => (
                    <option key={period.id} value={period.id}>
                      Tahun {period.year} - {period.semester === 1 ? 'Ganjil' : 'Genap'}{' '}
                      {period.isActive ? '(AKTIF)' : ''}
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              <p className='text-[10px] font-bold text-slate-400 uppercase'>
                TENTUKAN SEMESTER DIMANA MATA KULIAH INI DITAWARKAN
              </p>
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                className='h-11 cursor-pointer rounded-xl px-6 font-bold text-slate-600'
                disabled={isPending}
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              className='h-11 cursor-pointer rounded-xl bg-blue-600 px-8 font-black text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-blue-300'
              disabled={isPending || !courseId || !academicPeriodId}
            >
              {isPending ? 'Memproses...' : 'Ya, Offering!'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
