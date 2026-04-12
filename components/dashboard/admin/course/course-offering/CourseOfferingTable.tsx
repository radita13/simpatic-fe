'use client';

import {
  BookOpen,
  Calendar,
  User as UserIcon,
  Users as UsersIcon,
  Settings2,
  Trash2,
  MoreVertical,
} from 'lucide-react';
import { CourseOffering } from '@/types/course';
import { Lecturer } from '@/types/lecturer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface CourseOfferingTableProps {
  data: CourseOffering[];
  onAssignLecturer: (offering: CourseOffering) => void;
  onAssignClass: (offering: CourseOffering) => void;
}

export default function CourseOfferingTable({
  data,
  onAssignLecturer,
  onAssignClass,
}: CourseOfferingTableProps) {
  if (data.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white py-20 text-center shadow-xs'>
        <div className='mb-4 flex size-16 items-center justify-center rounded-full bg-slate-50 text-slate-400'>
          <BookOpen className='size-8' />
        </div>
        <h3 className='text-lg font-bold text-slate-900 uppercase italic'>
          Belum ada offering mata kuliah
        </h3>
        <p className='mx-auto mt-2 max-w-sm text-sm font-medium text-slate-500'>
          Buka offering mata kuliah baru untuk periode akademik aktif agar bisa diakses oleh
          mahasiswa dan dosen.
        </p>
      </div>
    );
  }

  return (
    <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-left text-sm'>
          <thead>
            <tr className='border-b border-slate-200 bg-slate-50/50'>
              <th className='px-6 py-4 font-black tracking-widest text-slate-700'>Mata Kuliah</th>
              <th className='px-6 py-4 font-black tracking-widest text-slate-700'>Periode</th>
              <th className='px-6 py-4 font-black tracking-widest text-slate-700'>Dosen Pengampu</th>
              <th className='px-6 py-4 font-black tracking-widest text-slate-700'>Kelas</th>
              <th className='px-6 py-4 text-center font-black tracking-widest text-slate-700'>
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-100'>
            {data.map((item) => {
              const pic = item.lecturerAssignments.find((a) => a.isPic)?.lecturer;
              const teamCount = item.lecturerAssignments.length;

              return (
                <TableRowItem
                  key={item.id}
                  item={item}
                  pic={pic}
                  teamCount={teamCount}
                  onAssignLecturer={onAssignLecturer}
                  onAssignClass={onAssignClass}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableRowItem({
  item,
  pic,
  teamCount,
  onAssignLecturer,
  onAssignClass,
}: {
  item: CourseOffering;
  pic: Lecturer | undefined;
  teamCount: number;
  onAssignLecturer: (offering: CourseOffering) => void;
  onAssignClass: (offering: CourseOffering) => void;
}) {
  return (
    <tr className='group transition-colors hover:bg-slate-50/50'>
      <td className='px-6 py-4'>
        <div className='flex flex-col'>
          <span className='text-sm font-bold text-slate-900'>{item.course.name}</span>
          <span className='text-[10px] font-black tracking-tighter text-slate-400 uppercase'>
            {item.course.code}
          </span>
        </div>
      </td>
      <td className='px-6 py-4'>
        <div className='flex items-center gap-2'>
          <Calendar className='size-4 text-blue-500' />
          <span className='text-sm font-bold text-slate-700'>
            {item.academicPeriod.year} - {item.academicPeriod.semester === 1 ? 'Ganjil' : 'Genap'}
          </span>
        </div>
      </td>
      <td className='px-6 py-4'>
        {pic ? (
          <div className='flex items-center gap-2'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50/50 text-blue-600'>
              <UserIcon className='size-4' />
            </div>
            <div className='flex flex-col'>
              <div className='flex items-center gap-1.5'>
                <span className='text-sm font-bold text-slate-900'>{pic.name}</span>
                {teamCount > 1 && (
                  <span className='inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-black text-slate-500 uppercase'>
                    +{teamCount - 1} lainya
                  </span>
                )}
              </div>
              <span className='text-[10px] font-black text-slate-400 uppercase'>
                {pic.lecturerCode} (PIC)
              </span>
            </div>
          </div>
        ) : (
          <div className='flex items-center gap-2'>
             {teamCount > 0 ? (
                <div className='flex items-center gap-2'>
                   <div className='flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 text-slate-400'>
                    <UsersIcon className='size-4' />
                  </div>
                  <span className='text-xs font-bold text-slate-600 uppercase'>{teamCount} Dosen Terdaftar</span>
                </div>
             ) : (
                <span className='rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-black tracking-tighter text-amber-600 uppercase'>
                  Belum Ada Dosen
                </span>
             )}
          </div>
        )}
      </td>
      <td className='px-6 py-4'>
        <div className='flex flex-wrap gap-1.5'>
          {item.courseClasses.length > 0 ? (
            item.courseClasses.map((cc) => (
              <span
                key={`cc-${cc.courseOfferingId}-${cc.classId}`}
                className='rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-black text-slate-600 uppercase italic transition-colors hover:bg-slate-200'
              >
                {cc.class.name}
              </span>
            ))
          ) : (
            <span className='text-xs font-semibold text-slate-400 italic'>
              Belum di-plot ke kelas
            </span>
          )}
        </div>
      </td>
      <td className='px-6 py-4'>
        <div className='flex items-center justify-center font-bold'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='ghost'
                className='size-8 cursor-pointer p-0 font-bold transition-all hover:bg-slate-100'
              >
                <MoreVertical className='size-4 text-slate-500' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align='end'
              className='w-52 overflow-hidden rounded-xl border-slate-200 p-1.5 shadow-lg shadow-slate-200/50'
            >
              <DropdownMenuItem
                onClick={() => onAssignLecturer(item)}
                className='flex cursor-pointer items-center gap-2 rounded-lg p-2 text-xs font-black text-slate-700 uppercase transition-all focus:bg-blue-50 focus:text-blue-700'
              >
                <Settings2 className='size-4' />
                Kelola PIC Dosen
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onAssignClass(item)}
                className='mt-0.5 flex cursor-pointer items-center gap-2 rounded-lg p-2 text-xs font-black text-slate-700 uppercase transition-all focus:bg-blue-50 focus:text-blue-700'
              >
                <UsersIcon className='size-4' />
                Plotting ke Kelas
              </DropdownMenuItem>
              <div className='my-1.5 h-px bg-slate-100' />
              <DropdownMenuItem className='flex cursor-pointer items-center gap-2 rounded-lg p-2 text-xs font-black text-red-600 uppercase transition-all focus:bg-red-50 focus:text-red-700'>
                <Trash2 className='size-4' />
                Hapus Offering
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
