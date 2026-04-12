'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { User, ChevronDown, Plus, Trash2, Star } from 'lucide-react';
import { useCourseOffering } from '@/hooks/admin/course/useCourseOffering';
import { CourseOffering } from '@/types/course';
import { Lecturer } from '@/types/lecturer';
import { useState } from 'react';
import { cn } from '@/lib/utils/utils';

interface AssignLecturerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  offering: CourseOffering | null;
  lecturers: Lecturer[];
  token: string;
}

export default function AssignLecturerDialog({
  open,
  onOpenChange,
  offering,
  lecturers,
  token,
}: AssignLecturerDialogProps) {
  const { isPending, assignLecturer, removeLecturer } = useCourseOffering();
  const [selectedLecturerId, setSelectedLecturerId] = useState('');

  const handleAddLecturer = () => {
    if (!offering || !selectedLecturerId) return;

    // Default to not PIC if team already exists, or PIC if it's the first one
    const isFirst = offering.lecturerAssignments.length === 0;

    assignLecturer(token, {
      courseOfferingId: offering.id,
      lecturerId: selectedLecturerId,
      isPic: isFirst,
    }).then(() => {
      setSelectedLecturerId('');
    });
  };

  const handleSetPic = (lecturerId: string) => {
    if (!offering) return;

    // Mark this lecturer as PIC
    assignLecturer(token, {
      courseOfferingId: offering.id,
      lecturerId,
      isPic: true,
    });
  };

  const currentAssignments = offering?.lecturerAssignments || [];

  // Filter out lecturers already assigned
  const availableLecturers = lecturers.filter(
    (l) => !currentAssignments.some((a) => a.lecturerId === l.id),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] max-w-2xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'>
              <User className='size-5 stroke-[2.5]' />
            </div>
            Kelola Tim Pengajar
          </DialogTitle>
        </DialogHeader>

        <div className='flex flex-col gap-8 px-6 py-8'>
          {/* Info Card */}
          <div className='rounded-xl border border-slate-100 bg-slate-50/50 p-4'>
            <p className='text-[10px] font-black tracking-wider text-slate-500 uppercase'>
              Informasi Mata Kuliah
            </p>
            <h4 className='mt-1 text-sm font-black text-slate-900'>{offering?.course.name}</h4>
            <p className='text-xs font-bold text-slate-500 uppercase'>
              Semester {offering?.academicPeriod.year} -{' '}
              {offering?.academicPeriod.semester === 1 ? 'Ganjil' : 'Genap'}
            </p>
          </div>

          {/* Add Section */}
          <div className='space-y-3'>
            <Label className='text-xs font-black tracking-wider text-slate-700 uppercase'>
              Tambah Dosen ke Tim
            </Label>
            <div className='flex gap-2'>
              <div className='relative flex-1'>
                <select
                  className='flex h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2 pr-10 text-sm font-bold shadow-sm transition-all focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600 focus-visible:outline-none'
                  value={selectedLecturerId}
                  onChange={(e) => setSelectedLecturerId(e.target.value)}
                  disabled={isPending}
                >
                  <option value='' disabled>
                    Pilih Dosen untuk ditambahkan...
                  </option>
                  {availableLecturers.map((lecturer) => (
                    <option key={lecturer.id} value={lecturer.id}>
                      {lecturer.name} ({lecturer.lecturerCode})
                    </option>
                  ))}
                </select>
                <ChevronDown className='pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-slate-400' />
              </div>
              <Button
                onClick={handleAddLecturer}
                disabled={isPending || !selectedLecturerId}
                className='h-12 rounded-xl bg-blue-600 px-6 font-black text-white hover:bg-blue-700'
              >
                <Plus className='mr-2 size-5' />
                Tambah
              </Button>
            </div>
          </div>

          {/* Team List */}
          <div className='space-y-4'>
            <Label className='text-xs font-black tracking-wider text-slate-700 uppercase'>
              Daftar Tim Pengajar ({currentAssignments.length})
            </Label>

            {currentAssignments.length === 0 ? (
              <div className='flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-12 text-slate-400'>
                <User className='mb-2 size-8 opacity-20' />
                <p className='text-xs font-bold uppercase'>Belum ada dosen yang ditugaskan</p>
              </div>
            ) : (
              <div className='divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm'>
                {currentAssignments.map((assignment) => (
                  <div
                    key={assignment.lecturerId}
                    className='group flex items-center justify-between p-4 transition-colors hover:bg-slate-50/50'
                  >
                    <div className='flex items-center gap-4'>
                      <div
                        className={cn(
                          'flex size-10 items-center justify-center rounded-full text-xs font-bold shadow-sm',
                          assignment.isPic
                            ? 'border border-amber-200 bg-amber-100 text-amber-700'
                            : 'border border-slate-200 bg-slate-100 text-slate-600',
                        )}
                      >
                        {assignment.lecturer.name.charAt(0)}
                      </div>
                      <div>
                        <div className='flex items-center gap-2'>
                          <p className='text-sm font-black text-slate-900'>
                            {assignment.lecturer.name}
                          </p>
                          {assignment.isPic && (
                            <span className='inline-flex items-center rounded-full border border-amber-100 bg-amber-50 px-2 py-0.5 text-[10px] font-black text-amber-600 uppercase'>
                              PIC UTAMA
                            </span>
                          )}
                        </div>
                        <p className='text-[10px] font-bold tracking-tight text-slate-400 uppercase'>
                          NIK: {assignment.lecturer.lecturerCode}
                        </p>
                      </div>
                    </div>

                    <div className='flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100'>
                      {!assignment.isPic && (
                        <Button
                          variant='ghost'
                          size='sm'
                          className='h-8 rounded-lg text-[10px] font-bold text-amber-600 uppercase hover:bg-amber-50'
                          onClick={() => handleSetPic(assignment.lecturerId)}
                          disabled={isPending}
                        >
                          <Star className='mr-1.5 size-3' />
                          Jadikan PIC
                        </Button>
                      )}
                      <Button
                        variant='ghost'
                        size='sm'
                        className='h-8 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700'
                        onClick={() =>
                          removeLecturer(token, offering?.id || '', assignment.lecturerId)
                        }
                        disabled={isPending}
                      >
                        <Trash2 className='size-3.5' />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className='flex items-center justify-end border-t border-slate-100 bg-slate-50/50 p-6'>
          <Button
            variant='outline'
            className='h-11 rounded-xl border-slate-200 px-8 font-black text-slate-600 hover:bg-white'
            onClick={() => onOpenChange(false)}
          >
            Selesai
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
