'use client';

import { Search, Eye, Trash2, Pencil, Link, Archive, List, ArchiveRestore } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Course } from '@/types/course';
import { Lecturer } from '@/types/lecturer';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { useRouter } from 'next/navigation';
import EditCourseDialog from '@/components/dashboard/admin/course/EditCourseDialog';
import DeleteCourseDialog from '@/components/dashboard/admin/course/DeleteCourseDialog';
import DetailCourseDialog from '@/components/dashboard/admin/course/DetailCourseDialog';
import RestoreCourseDialog from '@/components/dashboard/admin/course/RestoreCourseDialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface CourseTableProps {
  initialData: { data: Course[]; meta: Record<string, unknown> };
  lecturers: Lecturer[];
  searchParams: {
    page: number;
    search: string;
    deleted?: boolean;
  };
}

export default function CourseTable({ initialData, lecturers, searchParams }: CourseTableProps) {
  const router = useRouter();

  // Search State
  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const isDeletedMode = searchParams.deleted === true;

  // Dialog States
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isRestoreOpen, setIsRestoreOpen] = useState(false);

  // Update URL function
  useEffect(() => {
    if (debouncedSearch !== searchParams.search) {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (isDeletedMode) params.set('deleted', 'true');

      const newUrl = `/dashboard/admin/courses${params.toString() ? `?${params.toString()}` : ''}`;
      router.push(newUrl, { scroll: false });
    }
  }, [debouncedSearch, router, searchParams.search, isDeletedMode]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (isDeletedMode) params.set('deleted', 'true');
    if (newPage > 1) params.set('page', newPage.toString());

    const newUrl = `/dashboard/admin/courses${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(newUrl, { scroll: false });
  };

  const toggleTrashMode = () => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (!isDeletedMode) params.set('deleted', 'true');

    // Reset to page 1 when toggling modes
    const newUrl = `/dashboard/admin/courses${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(newUrl, { scroll: false });
  };

  const { data: courses, meta } = initialData;
  const totalPages = (meta.totalPages as number) || 1;
  const currentPage = searchParams.page || 1;

  const openActionDialog = (course: Course, action: 'edit' | 'delete' | 'detail' | 'restore') => {
    setSelectedCourse(course);
    if (action === 'edit') setIsEditOpen(true);
    if (action === 'delete') setIsDeleteOpen(true);
    if (action === 'detail') setIsDetailOpen(true);
    if (action === 'restore') setIsRestoreOpen(true);
  };

  return (
    <div className='flex flex-col gap-6'>
      {/* Filters Section */}
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='relative w-full sm:max-w-md'>
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
            <Search className='size-5 text-slate-400' />
          </div>
          <Input
            type='text'
            placeholder='Cari Nama atau Kode MK...'
            className='h-11 border-slate-200 bg-white pl-10 shadow-xs focus-visible:ring-blue-600'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className='flex items-center gap-2'>
          <div className='mr-2 flex items-center gap-2 text-sm font-semibold text-slate-500'>
            Total{' '}
            <span
              className={`rounded-md px-2 py-0.5 ${isDeletedMode ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}
            >
              {(meta.totalItems as number) || 0}
            </span>{' '}
            MK
          </div>
          <Button
            variant={isDeletedMode ? 'default' : 'outline'}
            className={
              isDeletedMode
                ? 'bg-slate-800 hover:bg-slate-700'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }
            onClick={toggleTrashMode}
          >
            {isDeletedMode ? (
              <>
                <List className='mr-2 size-4' /> Lihat Data Aktif
              </>
            ) : (
              <>
                <Archive className='mr-2 size-4' /> Lihat Arsip
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Table Section */}
      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/50'>
                <th className='w-16 px-6 py-4 font-bold text-slate-700'>Kode</th>
                <th className='px-6 py-4 font-bold text-slate-700'>Mata Kuliah</th>
                <th className='hidden px-6 py-4 font-bold text-slate-700 md:table-cell'>
                  Koordinator
                </th>
                <th className='hidden px-6 py-4 font-bold text-slate-700 lg:table-cell'>Modul</th>
                <th className='px-6 py-4 text-center font-bold text-slate-700'>Aksi</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan={5} className='h-32 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-500'>
                      <Search className='mb-2 size-8 text-slate-300' />
                      <p className='text-sm font-medium'>
                        {isDeletedMode
                          ? 'Tidak ada arsip mata kuliah yang terhapus.'
                          : 'Tidak ada data mata kuliah ditemukan.'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                courses.map((course) => (
                  <tr
                    key={course.id}
                    className={`group transition-colors hover:bg-slate-50/80 ${isDeletedMode ? 'bg-slate-50/30 opacity-75 grayscale-30' : ''}`}
                  >
                    <td className='px-6 py-4'>
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${isDeletedMode ? 'bg-slate-200 text-slate-500' : 'bg-slate-100 text-slate-600'}`}
                      >
                        {course.code}
                      </span>
                    </td>
                    <td className='px-6 py-4'>
                      <div
                        className={`font-bold ${isDeletedMode ? 'text-slate-600' : 'text-slate-900'}`}
                      >
                        {course.name}
                      </div>
                      {course.description && (
                        <div className='mt-1 line-clamp-1 text-xs text-slate-500'>
                          {course.description}
                        </div>
                      )}
                    </td>
                    <td className='hidden px-6 py-4 md:table-cell'>
                      {course.coordinator ? (
                        <div className='flex items-center gap-2'>
                          <Avatar className='size-6 border border-slate-200'>
                            <AvatarImage
                              src={`https://api.dicebear.com/7.x/initials/svg?seed=${course.coordinator.name}`}
                            />
                            <AvatarFallback className='bg-blue-100 text-[10px] font-bold text-blue-600'>
                              {course.coordinator.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className='font-medium text-slate-700'>
                            {course.coordinator.name}
                          </span>
                        </div>
                      ) : (
                        <span className='text-slate-400 italic'>Belum Diatur</span>
                      )}
                    </td>
                    <td className='hidden px-6 py-4 lg:table-cell'>
                      <TooltipProvider delayDuration={300}>
                        <div className='flex items-center gap-2'>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span>
                                <Link
                                  className={`size-4 transition-colors ${course.lecturerManualUrl ? 'text-blue-600' : 'text-slate-300'}`}
                                />
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                {course.lecturerManualUrl
                                  ? `URL Modul Dosen`
                                  : 'URL Modul Dosen belum ditambahkan'}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                          <span className='text-slate-300'>|</span>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span>
                                <Link
                                  className={`size-4 transition-colors ${course.studentManualUrl ? 'text-teal-600' : 'text-slate-300'}`}
                                />
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                {course.studentManualUrl
                                  ? `URL Modul Mahasiswa`
                                  : 'URL Modul Mahasiswa belum ditambahkan'}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </TooltipProvider>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center justify-center gap-2'>
                        {isDeletedMode ? (
                          <Button
                            variant='outline'
                            size='sm'
                            className='cursor-pointer rounded-md border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 hover:text-teal-800'
                            onClick={() => openActionDialog(course, 'restore')}
                          >
                            <ArchiveRestore className='mr-1.5 size-4' /> Pulihkan
                          </Button>
                        ) : (
                          <>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='cursor-pointer rounded-md bg-blue-100 text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                              title='Detail'
                              onClick={() => openActionDialog(course, 'detail')}
                            >
                              <Eye className='size-5' />
                            </Button>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='cursor-pointer rounded-md bg-amber-100 text-amber-600 hover:bg-amber-50 hover:text-amber-700'
                              title='Edit'
                              onClick={() => openActionDialog(course, 'edit')}
                            >
                              <Pencil className='size-5' />
                            </Button>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='cursor-pointer rounded-md bg-red-100 text-red-600 hover:bg-red-50 hover:text-red-700'
                              title='Hapus'
                              onClick={() => openActionDialog(course, 'delete')}
                            >
                              <Trash2 className='size-5' />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        {totalPages > 1 && (
          <div className='flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-6 py-4'>
            <span className='text-sm font-medium text-slate-500'>
              Menampilkan Halaman <span className='font-bold text-slate-900'>{currentPage}</span>{' '}
              dari <span className='font-bold text-slate-900'>{totalPages}</span>
            </span>
            <div className='flex gap-2'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className='cursor-pointer border-slate-200 bg-white font-medium hover:bg-slate-50'
              >
                Sebelumnya
              </Button>
              <Button
                variant='outline'
                size='sm'
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className='cursor-pointer border-slate-200 bg-white font-medium hover:bg-slate-50'
              >
                Selanjutnya
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Dialogs */}
      {selectedCourse && (
        <>
          <EditCourseDialog
            course={selectedCourse}
            lecturers={lecturers}
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
          />
          <DeleteCourseDialog
            course={selectedCourse}
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
          />
          <DetailCourseDialog
            course={selectedCourse}
            open={isDetailOpen}
            onOpenChange={setIsDetailOpen}
          />
          <RestoreCourseDialog
            course={selectedCourse}
            open={isRestoreOpen}
            onOpenChange={setIsRestoreOpen}
          />
        </>
      )}
    </div>
  );
}
