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
import { Lecturer } from '@/types/lecturer';
import { Mail, GraduationCap, Clock, CheckCircle2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface DetailLecturerDialogProps {
  lecturer: Lecturer;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DetailLecturerDialog({
  lecturer,
  open,
  onOpenChange,
}: DetailLecturerDialogProps) {
  const joinDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
  }).format(new Date(lecturer.createdAt));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        {/* Header Background */}
        <div className='h-32 w-full bg-linear-to-r from-blue-600 to-indigo-600' />

        {/* Profile Section */}
        <div className='relative px-6 pb-6'>
          {/* Avatar Positioned Over Background */}
          <div className='absolute -top-12 left-6'>
            <Avatar className='size-24 border-4 border-white shadow-md'>
              <AvatarImage
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${lecturer.name}`}
                alt={lecturer.name}
              />
              <AvatarFallback className='bg-blue-100 text-2xl font-black text-blue-600'>
                {lecturer.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className='ml-auto flex shrink-0 items-center gap-2 pt-4 pb-2 text-right opacity-0'>
            {/* Kept wrapper for spacing only since the badge is removed for flexibility to add right actions later */}
            <span className='invisible p-2'>Spacer</span>
          </div>

          {/* Name & Basic Info */}
          <div className='mt-2'>
            <DialogHeader className='text-left'>
              <DialogTitle className='text-2xl font-black tracking-tight text-slate-900'>
                {lecturer.name}
              </DialogTitle>
              <DialogDescription className='mt-1 flex items-center gap-1.5 font-medium text-slate-500'>
                <GraduationCap className='size-4' />
                Dosen Pengajar
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Detailed Info Cards */}
          <div className='mt-6 space-y-3'>
            <div className='flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100'>
              <div className='flex size-10 items-center justify-center rounded-lg bg-white shadow-xs'>
                <CheckCircle2 className='size-5 text-blue-600' />
              </div>
              <div className='flex flex-col'>
                <span className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
                  Kode Dosen / NIK
                </span>
                <span className='font-semibold text-slate-900'>{lecturer.lecturerCode}</span>
              </div>
            </div>

            <div className='flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100'>
              <div className='flex size-10 items-center justify-center rounded-lg bg-white shadow-xs'>
                <Mail className='size-5 text-purple-600' />
              </div>
              <div className='flex flex-col'>
                <span className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
                  Email
                </span>
                <span className='font-semibold text-slate-900'>{lecturer.email}</span>
              </div>
            </div>

            <div className='flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100'>
              <div className='flex size-10 items-center justify-center rounded-lg bg-white shadow-xs'>
                <Clock className='size-5 text-emerald-600' />
              </div>
              <div className='flex flex-col'>
                <span className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
                  Terdaftar Sejak
                </span>
                <span className='font-semibold text-slate-900'>{joinDate}</span>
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
