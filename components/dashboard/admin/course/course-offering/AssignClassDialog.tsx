'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { School, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useCourseOffering } from '@/hooks/admin/course/useCourseOffering';
import { CourseOffering } from '@/types/course';
import { Class } from '@/types/class';
import { useState } from 'react';

interface AssignClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  offering: CourseOffering | null;
  classes: Class[];
  token: string;
}

export default function AssignClassDialog({ 
  open, 
  onOpenChange, 
  offering, 
  classes, 
  token 
}: AssignClassDialogProps) {
  const { isPending, assignClass } = useCourseOffering();
  const [classId, setClassId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offering || !classId) return;

    // Cek apakah kelas sudah di-assign
    if (offering.courseClasses.some((cc) => cc.classId === classId)) {
      alert('Kelas ini sudah terdaftar di mata kuliah ini');
      return;
    }
    
    assignClass(token, { 
      courseOfferingId: offering.id, 
      classId 
    }).then(() => {
      onOpenChange(false);
      setClassId('');
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <School className='size-5 stroke-[2.5]' />
            </div>
            Plotting Kelas
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className='flex flex-col gap-6 px-6 py-8'>
            <div className='rounded-xl border border-blue-100 bg-blue-50/50 p-4'>
              <p className='text-[10px] font-black text-blue-600 uppercase tracking-wider'>Informasi Mata Kuliah</p>
              <h4 className='mt-1 text-sm font-black text-slate-900'>{offering?.course.name}</h4>
              <p className='text-xs font-bold text-slate-500 uppercase'>
                {offering?.academicPeriod.year} - {offering?.academicPeriod.semester === 1 ? 'Ganjil' : 'Genap'}
              </p>
            </div>

            <div className='space-y-3'>
              <Label htmlFor='classId' className='text-xs font-black text-slate-700 uppercase tracking-wider'>
                Pilih Kelas <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <select
                  id='classId'
                  className='flex h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2 pr-10 text-sm font-bold shadow-sm transition-all focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  value={classId}
                  onChange={(e) => setClassId(e.target.value)}
                  disabled={isPending}
                  required
                >
                  <option value='' disabled>Pilih Kelas</option>
                  {classes.map((c) => {
                    const isAssigned = offering?.courseClasses.some(cc => cc.classId === c.id);
                    return (
                      <option key={c.id} value={c.id} disabled={isAssigned}>
                        {c.name} {isAssigned ? '(SUDAH TERDAFTAR)' : ''}
                      </option>
                    );
                  })}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              <p className='text-[10px] font-bold text-slate-400 uppercase'>KELAS YANG TERDAFTAR AKAN DAPAT MENGAKSES MONITORING PCES</p>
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
              className='h-11 cursor-pointer rounded-xl bg-blue-600 px-8 font-black text-white shadow-lg shadow-blue-100 transition-all hover:bg-blue-700 hover:shadow-blue-200'
              disabled={isPending || !classId}
            >
              <CheckCircle2 className='mr-2 size-4' />
              {isPending ? 'Memproses...' : 'Daftarkan Kelas'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
