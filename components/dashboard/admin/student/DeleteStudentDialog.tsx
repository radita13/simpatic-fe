'use client';

import { Trash2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from '@/components/ui/dialog';
import { useTransition, useState } from 'react';
import { deleteStudentAction } from '@/app/actions/admin/student';
import { toast } from 'sonner';
import { getStatusColor } from '@/lib/utils/student';

// Simplified Student type just for Delete interface mapping from old code
interface DeleteStudentDialogProps {
  student: {
    id: string;
    nim: string;
    name: string;
    email: string;
    programStudi: string;
    academicPeriodName: string;
    status: string;
  };
}

export default function DeleteStudentDialog({ student }: DeleteStudentDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteStudentAction(student.id);

      if (result.success) {
        toast.success(result.message);
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className='cursor-pointer rounded-md bg-red-100 p-2 text-red-600 transition-colors hover:bg-red-200'>
          <Trash2 className='size-5' />
        </button>
      </DialogTrigger>
      <DialogContent className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[450px]'>
        <DialogHeader className='flex flex-row justify-between border-b border-slate-100 bg-slate-50/50 p-6 pb-5'>
          <div className='space-y-2'>
            <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
              <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-600'>
                <AlertTriangle className='size-5 stroke-[2.5]' />
              </div>
              Hapus Mahasiswa
            </DialogTitle>
            <DialogDescription className='text-sm text-slate-500'>
              Tindakan ini akan memindahkan data mahasiswa secara{' '}
              <span className='font-bold text-red-600'>soft-delete</span> (tidak terhapus permanen
              namun hilang dari daftar aktif).
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className='flex flex-col gap-1 p-6 text-sm text-slate-700'>
          <p>Anda yakin ingin menghapus mahasiswa berikut?</p>
          <div className='mt-4 flex flex-col gap-2 rounded-lg border border-slate-100 bg-slate-50 p-4'>
            <div className='flex items-center justify-between'>
              <span className='font-medium text-slate-500'>Nama</span>
              <span className='font-bold text-slate-900'>{student.name}</span>
            </div>
            <div className='flex items-center justify-between'>
              <span className='font-medium text-slate-500'>NIM</span>
              <span className='font-bold text-slate-900'>{student.nim}</span>
            </div>
            <div className='flex items-center justify-between'>
              <span className='font-medium text-slate-500'>Program Studi</span>
              <span className='w-2/3 truncate text-right font-semibold text-slate-700'>
                {student.programStudi}
              </span>
            </div>

            <div className='mt-2 flex items-center justify-between border-t border-slate-200/50 pt-2'>
              <span className='font-medium text-slate-500'>Email</span>
              <span className='w-2/3 truncate text-right font-semibold text-slate-700'>
                {student.email}
              </span>
            </div>
            <div className='flex items-center justify-between'>
              <span className='font-medium text-slate-500'>Periode Masuk</span>
              <span className='w-2/3 truncate text-right font-semibold text-slate-700'>
                {student.academicPeriodName}
              </span>
            </div>
            <div className='flex items-center justify-between'>
              <span className='font-medium text-slate-500'>Status</span>
              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${getStatusColor(student.status)}`}
              >
                {student.status}
              </span>
            </div>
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
            onClick={handleDelete}
            disabled={isPending}
            className='h-10 bg-red-600 px-6 font-bold shadow-sm hover:bg-red-700'
          >
            {isPending ? 'Menghapus...' : 'Ya, Hapus'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
