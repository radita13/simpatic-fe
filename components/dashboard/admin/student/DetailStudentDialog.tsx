'use client';

import { Eye, Info } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getStatusColor } from '@/lib/utils/student';

interface DetailStudentDialogProps {
  student: {
    nim: string;
    name: string;
    email: string;
    programStudi: string;
    status: string;
    academicPeriodName: string;
  };
}

export default function DetailStudentDialog({ student }: DetailStudentDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className='cursor-pointer rounded-md bg-blue-100 p-2 text-blue-600 transition-colors hover:bg-blue-200'>
          <Eye className='size-5' />
        </button>
      </DialogTrigger>
      <DialogContent className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[500px]'>
        <DialogHeader className='flex flex-row justify-between border-b border-slate-100 bg-slate-50/50 p-6 pb-5'>
          <div className='space-y-2'>
            <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
              <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
                <Info className='size-5 stroke-[2.5]' />
              </div>
              Detail Mahasiswa
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className='flex flex-col gap-4 p-6'>
          <div className='grid grid-cols-3 gap-2 border-b border-slate-100 pb-4'>
            <div className='col-span-1 text-sm font-semibold text-slate-500'>Nama Lengkap</div>
            <div className='col-span-2 text-sm font-bold text-slate-900'>{student.name}</div>
          </div>
          <div className='grid grid-cols-3 gap-2 border-b border-slate-100 pb-4'>
            <div className='col-span-1 text-sm font-semibold text-slate-500'>NIM</div>
            <div className='col-span-2 text-sm font-bold text-slate-900'>{student.nim}</div>
          </div>
          <div className='grid grid-cols-3 gap-2 border-b border-slate-100 pb-4'>
            <div className='col-span-1 text-sm font-semibold text-slate-500'>Email</div>
            <div className='col-span-2 text-sm font-bold text-slate-900'>{student.email}</div>
          </div>
          <div className='grid grid-cols-3 gap-2 border-b border-slate-100 pb-4'>
            <div className='col-span-1 text-sm font-semibold text-slate-500'>Program Studi</div>
            <div className='col-span-2 text-sm font-bold text-slate-900'>
              {student.programStudi}
            </div>
          </div>
          <div className='grid grid-cols-3 gap-2 border-b border-slate-100 pb-4'>
            <div className='col-span-1 text-sm font-semibold text-slate-500'>Periode Masuk</div>
            <div className='col-span-2 text-sm font-bold text-slate-900'>
              {student.academicPeriodName}
            </div>
          </div>
          <div className='grid grid-cols-3 gap-2'>
            <div className='col-span-1 text-sm font-semibold text-slate-500'>Status</div>
            <div className='col-span-2'>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(student.status)}`}
              >
                {student.status}
              </span>
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end border-t border-slate-100 bg-slate-50/50 px-6 py-4'>
          <DialogClose asChild>
            <Button variant='outline' className='h-10 px-6 font-bold text-slate-700'>
              Tutup
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
