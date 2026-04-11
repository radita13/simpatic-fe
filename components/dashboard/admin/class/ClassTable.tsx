'use client';

import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { useRouter } from 'next/navigation';
import EditClassDialog from '@/components/dashboard/admin/class/EditClassDialog';
import DeleteClassDialog from '@/components/dashboard/admin/class/DeleteClassDialog';
import DetailClassDialog from '@/components/dashboard/admin/class/DetailClassDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Class, PRODI_LABELS } from '@/types/class';
import { cn } from '@/lib/utils/utils';
import { Search, Pencil, Trash2, School, Eye, Calendar } from 'lucide-react';

interface ClassTableProps {
  initialData: { data: Class[]; meta: Record<string, unknown> };
  searchParams: {
    page: number;
    search: string;
    prodi?: string;
    year?: number;
  };
}

export default function ClassTable({ initialData, searchParams }: ClassTableProps) {
  const router = useRouter();

  // Search State
  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Dialog States
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);

  // Update URL function
  useEffect(() => {
    if (debouncedSearch !== searchParams.search) {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set('search', debouncedSearch);

      const newUrl = `/dashboard/admin/classes${params.toString() ? `?${params.toString()}` : ''}`;
      router.push(newUrl, { scroll: false });
    }
  }, [debouncedSearch, router, searchParams.search]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (newPage > 1) params.set('page', newPage.toString());

    const newUrl = `/dashboard/admin/classes${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(newUrl, { scroll: false });
  };

  const { data: classes, meta } = initialData;
  const totalPages = (meta.totalPages as number) || 1;
  const currentPage = searchParams.page || 1;

  const openActionDialog = (cls: Class, action: 'edit' | 'delete' | 'detail') => {
    setSelectedClass(cls);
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
            placeholder='Cari nama kelas...'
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
          Kelas
        </div>
      </div>

      {/* Table Section */}
      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm text-slate-600'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/50'>
                <th className='px-6 py-4 text-[15px] font-bold text-slate-700'>Nama Kelas</th>
                <th className='px-6 py-4 text-[15px] font-bold text-slate-700'>Tahun Angkatan</th>
                <th className='hidden px-6 py-4 text-[15px] font-bold text-slate-700 md:table-cell'>
                  Program Studi
                </th>
                <th className='px-6 py-4 text-center text-[15px] font-bold text-slate-700'>Aksi</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {classes.length === 0 ? (
                <tr>
                  <td colSpan={4} className='h-32 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-500'>
                      <Search className='mb-2 size-8 text-slate-300' />
                      <p className='text-sm font-medium'>Tidak ada data kelas ditemukan.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                classes.map((cls) => (
                  <tr key={cls.id} className='group transition-colors hover:bg-slate-50/80'>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
                          <School className='size-5' />
                        </div>
                        <div>
                          <div className='font-bold text-slate-900'>{cls.name}</div>
                          {/* Mobile Prodi Badge */}
                          <div className='mt-1 md:hidden'>
                            <span
                              className={cn(
                                'rounded-full px-2 py-0.5 text-[10px] font-medium',
                                cls.prodi === 'D3_KEPERAWATAN'
                                  ? 'bg-blue-100 text-blue-700'
                                  : cls.prodi === 'SARJANA_FARMASI'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-purple-100 text-purple-700',
                              )}
                            >
                              {PRODI_LABELS[cls.prodi] || cls.prodi}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center font-medium text-slate-600'>
                        <Calendar className='mr-2 size-4 text-slate-400' />
                        {cls.year}
                      </div>
                    </td>
                    <td className='hidden px-6 py-4 md:table-cell'>
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                          cls.prodi === 'D3_KEPERAWATAN'
                            ? 'bg-blue-100 text-blue-700'
                            : cls.prodi === 'SARJANA_FARMASI'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-purple-100 text-purple-700',
                        )}
                      >
                        {PRODI_LABELS[cls.prodi] || cls.prodi}
                      </span>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center justify-center gap-2'>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-blue-100 text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                          title='Detail'
                          onClick={() => openActionDialog(cls, 'detail')}
                        >
                          <Eye className='size-5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-amber-100 text-amber-600 hover:bg-amber-50 hover:text-amber-700'
                          title='Edit'
                          onClick={() => openActionDialog(cls, 'edit')}
                        >
                          <Pencil className='size-5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-red-100 text-red-600 hover:bg-red-50 hover:text-red-700'
                          title='Hapus'
                          onClick={() => openActionDialog(cls, 'delete')}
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
      {selectedClass && (
        <>
          <EditClassDialog open={isEditOpen} onOpenChange={setIsEditOpen} cls={selectedClass} />
          <DeleteClassDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            cls={selectedClass}
          />
          <DetailClassDialog
            open={isDetailOpen}
            onOpenChange={setIsDetailOpen}
            cls={selectedClass}
          />
        </>
      )}
    </div>
  );
}
