'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Course } from '@/types/course';
import { BookOpen, UserCircle, AlignLeft, Link as LinkIcon } from 'lucide-react';

interface DetailCourseDialogProps {
  course: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DetailCourseDialog({
  course,
  open,
  onOpenChange,
}: DetailCourseDialogProps) {
  const joinDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
  }).format(new Date(course.createdAt));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-xl gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        {/* Header Background */}
        <div className='h-32 w-full bg-linear-to-r from-emerald-600 to-teal-600' />

        {/* Info Section */}
        <div className='relative px-6 pb-6'>
          {/* Icon Positioned Over Background */}
          <div className='absolute -top-12 left-6 flex size-24 items-center justify-center rounded-xl border-4 border-white bg-white shadow-md'>
            <BookOpen className='size-10 text-teal-600' />
          </div>

          <div className='ml-auto flex shrink-0 items-center justify-end gap-2 pt-4 pb-2'>
            <span className='rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-700'>
              {course.code}
            </span>
          </div>

          {/* Name & Basic Info */}
          <div className='mt-2'>
            <DialogHeader className='text-left'>
              <DialogTitle className='text-2xl font-black tracking-tight text-slate-900'>
                {course.name}
              </DialogTitle>
              <DialogDescription className='mt-1 text-sm font-medium text-slate-500'>
                Terdaftar dalam sistem sejak {joinDate}
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Detailed Info Cards */}
          <div className='mt-6 space-y-3'>
            <div className='flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-xs'>
                <AlignLeft className='size-5 text-indigo-600' />
              </div>
              <div className='flex flex-col'>
                <span className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
                  Deskripsi
                </span>
                <span className='mt-1 text-sm leading-relaxed font-medium text-slate-700'>
                  {course.description || (
                    <span className='text-slate-400 italic'>Tidak ada deskripsi.</span>
                  )}
                </span>
              </div>
            </div>

            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              <div className='flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100'>
                <div className='flex size-10 items-center justify-center rounded-lg bg-white shadow-xs'>
                  <UserCircle className='size-5 text-blue-600' />
                </div>
                <div className='flex flex-col overflow-hidden'>
                  <span className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
                    Koordinator
                  </span>
                  <span className='truncate font-semibold text-slate-900'>
                    {course.coordinator?.name || (
                      <span className='text-slate-400 italic'>Belum Diatur</span>
                    )}
                  </span>
                </div>
              </div>

              <div className='flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100'>
                <div className='flex w-full flex-col gap-2'>
                  <span className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
                    Manual Modul
                  </span>
                  <div className='flex gap-2 text-sm'>
                    {course.lecturerManualUrl ? (
                      <a
                        href={course.lecturerManualUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='flex items-center gap-1 text-blue-600 hover:underline'
                      >
                        <LinkIcon className='size-3' /> Dosen
                      </a>
                    ) : (
                      <span className='text-slate-400 line-through'>Dosen</span>
                    )}
                    <span className='text-slate-300'>•</span>
                    {course.studentManualUrl ? (
                      <a
                        href={course.studentManualUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='flex items-center gap-1 text-blue-600 hover:underline'
                      >
                        <LinkIcon className='size-3' /> Mhs
                      </a>
                    ) : (
                      <span className='text-slate-400 line-through'>Mhs</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className='flex items-center justify-end border-t border-slate-100 bg-slate-50/50 p-4 px-6'>
          <DialogClose asChild>
            <Button
              type='button'
              className='h-10 cursor-pointer bg-slate-900 px-6 font-bold text-white shadow-sm hover:bg-slate-800'
            >
              Tutup
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
