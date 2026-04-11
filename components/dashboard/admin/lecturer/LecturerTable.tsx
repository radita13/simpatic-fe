'use client';

import { Search, Eye, Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lecturer } from '@/types/lecturer';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { useRouter } from 'next/navigation';

import EditLecturerDialog from '@/components/dashboard/admin/lecturer/EditLecturerDialog';
import DeleteLecturerDialog from '@/components/dashboard/admin/lecturer/DeleteLecturerDialog';
import DetailLecturerDialog from '@/components/dashboard/admin/lecturer/DetailLecturerDialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface LecturerTableProps {
  initialData: { data: Lecturer[]; meta: Record<string, unknown> };
  searchParams: {
    page: number;
    search: string;
  };
}

export default function LecturerTable({ initialData, searchParams }: LecturerTableProps) {
  const router = useRouter();

  // Search State
  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Dialog States
  const [selectedLecturer, setSelectedLecturer] = useState<Lecturer | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Update URL function
  useEffect(() => {
    if (debouncedSearch !== searchParams.search) {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set('search', debouncedSearch);

      const newUrl = `/dashboard/admin/lecturer${params.toString() ? `?${params.toString()}` : ''}`;
      router.push(newUrl, { scroll: false });
    }
  }, [debouncedSearch, router, searchParams.search]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (newPage > 1) params.set('page', newPage.toString());

    const newUrl = `/dashboard/admin/lecturer${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(newUrl, { scroll: false });
  };

  const { data: lecturers, meta } = initialData;
  const totalPages = (meta.totalPages as number) || 1;
  const currentPage = searchParams.page || 1;

  const openActionDialog = (lecturer: Lecturer, action: 'edit' | 'delete' | 'detail') => {
    setSelectedLecturer(lecturer);
    if (action === 'edit') setIsEditOpen(true);
    if (action === 'delete') setIsDeleteOpen(true);
    if (action === 'detail') setIsDetailOpen(true);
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
            placeholder='Cari NIK atau Nama Dosen...'
            className='h-11 border-slate-200 bg-white pl-10 shadow-xs focus-visible:ring-blue-600'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
          Total{' '}
          <span className='rounded-md bg-blue-100 px-2 py-0.5 text-blue-700'>
            {(meta.totalItems as number) || 0}
          </span>{' '}
          Dosen
        </div>
      </div>

      {/* Table Section */}
      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/50'>
                <th className='px-6 py-4 font-bold text-slate-700'>Profil Dosen</th>
                <th className='px-6 py-4 font-bold text-slate-700'>Kode / NIK</th>
                <th className='hidden px-6 py-4 font-bold text-slate-700 md:table-cell'>Gmail</th>
                <th className='px-6 py-4 font-bold text-slate-700'>Terdaftar</th>
                <th className='px-6 py-4 text-center font-bold text-slate-700'>Aksi</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {lecturers.length === 0 ? (
                <tr>
                  <td colSpan={5} className='h-32 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-500'>
                      <Search className='mb-2 size-8 text-slate-300' />
                      <p className='text-sm font-medium'>Tidak ada data dosen yang ditemukan.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                lecturers.map((lecturer) => (
                  <tr key={lecturer.id} className='group transition-colors hover:bg-slate-50/80'>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        <Avatar className='h-9 w-9 border border-slate-200'>
                          <AvatarImage
                            src={`https://api.dicebear.com/7.x/initials/svg?seed=${lecturer.name}`}
                          />
                          <AvatarFallback className='bg-blue-100 font-bold text-blue-600'>
                            {lecturer.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className='font-bold text-slate-900'>{lecturer.name}</div>
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <span className='font-mono font-medium text-slate-600'>
                        {lecturer.lecturerCode}
                      </span>
                    </td>
                    <td className='hidden px-6 py-4 md:table-cell'>
                      <span className='text-slate-500'>{lecturer.email}</span>
                    </td>
                    <td className='px-6 py-4'>
                      <span className='text-slate-500'>
                        {new Date(lecturer.createdAt).toLocaleDateString('id-ID', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center justify-center gap-2'>
                        <Button
                          size='icon'
                          className='cursor-pointer rounded-md bg-blue-100 p-2 text-blue-600 transition-colors hover:bg-blue-200'
                          title='Detail'
                          onClick={() => openActionDialog(lecturer, 'detail')}
                        >
                          <Eye className='size-5' />
                        </Button>
                        <Button
                          size='icon'
                          className='cursor-pointer rounded-md bg-amber-100 p-2 text-amber-600 transition-colors hover:bg-amber-200'
                          title='Edit'
                          onClick={() => openActionDialog(lecturer, 'edit')}
                        >
                          <Pencil className='size-5' />
                        </Button>
                        <Button
                          size='icon'
                          className='cursor-pointer rounded-md bg-red-100 p-2 text-red-600 transition-colors hover:bg-red-200'
                          title='Hapus'
                          onClick={() => openActionDialog(lecturer, 'delete')}
                        >
                          <Trash2 className='size-5' />
                        </Button>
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
      {selectedLecturer && (
        <>
          <EditLecturerDialog
            lecturer={selectedLecturer}
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
          />
          <DeleteLecturerDialog
            lecturer={selectedLecturer}
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
          />
          <DetailLecturerDialog
            lecturer={selectedLecturer}
            open={isDetailOpen}
            onOpenChange={setIsDetailOpen}
          />
        </>
      )}
    </div>
  );
}
