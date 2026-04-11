'use client';

import { Calendar, Pencil, Trash2, Eye, Layers } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { useStaseTable } from '@/hooks/admin/stase/useStaseTable';
import { StaseFilters } from './StaseFilters';
import EditStaseDialog from './EditStaseDialog';
import DeleteStaseDialog from './DeleteStaseDialog';
import { Stase } from '@/types/stase';
import { CourseOffering } from '@/types/course';

interface StaseTableProps {
  initialData: {
    data: Stase[];
    meta: { totalItems: number; totalPages: number };
  };
  searchParams: {
    page: number;
    search: string;
    courseOfferingId: string;
  };
  offerings: CourseOffering[];
}

export default function StaseTable({ initialData, searchParams, offerings }: StaseTableProps) {
  const router = useRouter();

  const {
    searchTerm,
    setSearchTerm,
    handlePageChange,
    handleOfferingFilter,
    openActionDialog,
    isEditOpen,
    setIsEditOpen,
    isDeleteOpen,
    setIsDeleteOpen,
    selectedStase,
    currentPage,
  } = useStaseTable(searchParams);

  // Data extraction
  const stases = initialData?.data || [];
  const meta = initialData?.meta || { totalItems: 0, totalPages: 0 };
  const totalPages = meta?.totalPages || 1;

  return (
    <div className='flex flex-col gap-6'>
      <StaseFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedOfferingId={searchParams.courseOfferingId}
        offerings={offerings}
        onOfferingFilter={handleOfferingFilter}
        totalItems={meta.totalItems}
      />

      {/* Table Section */}
      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/50'>
                <th className='px-6 py-4 text-[15px] font-black text-slate-700'>Nama Stase</th>
                <th className='px-6 py-4 text-[15px] font-black text-slate-700'>Mata Kuliah</th>
                <th className='px-6 py-4 text-[15px] font-black text-slate-700'>Tanggal Mulai</th>
                <th className='px-6 py-4 text-[15px] font-black text-slate-700'>Tanggal Selesai</th>
                <th className='px-6 py-4 text-center text-[15px] font-black text-slate-700'>
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {stases.length === 0 ? (
                <tr>
                  <td colSpan={5} className='h-32 text-center text-slate-500'>
                    Tidak ada data gelombang stase yang ditemukan.
                  </td>
                </tr>
              ) : (
                stases.map((stase) => (
                  <tr key={stase.id} className='group transition-colors hover:bg-slate-50/50'>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
                          <Layers className='size-5' />
                        </div>
                        <div className='flex flex-col'>
                          <div className='text-sm font-bold text-slate-900 transition-colors duration-200 group-hover:text-blue-600'>
                            {stase.name}
                          </div>
                          <span className='text-[10px] font-black tracking-tighter text-slate-400 uppercase'>
                            ID: {stase.id.slice(0, 8)}...
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4 text-sm font-semibold text-slate-700'>
                      <div className='flex flex-col'>
                        <span>{stase.courseOffering?.course.name || 'N/A'}</span>
                        <span className='text-[10px] text-slate-400 capitalize'>
                          {stase.courseOffering?.academicPeriod.year} -{' '}
                          {stase.courseOffering?.academicPeriod.semester === 1 ? 'Ganjil' : 'Genap'}
                        </span>
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
                        <Calendar className='size-4 text-slate-400' />
                        {format(new Date(stase.startDate), 'dd MMM yyyy', { locale: localeId })}
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
                        <Calendar className='size-4 text-slate-400' />
                        {format(new Date(stase.endDate), 'dd MMM yyyy', { locale: localeId })}
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center justify-center gap-2'>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-blue-100 text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                          onClick={() => router.push(`/dashboard/admin/stase/${stase.id}`)}
                        >
                          <Eye className='size-5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-amber-100 text-amber-600 hover:bg-amber-50 hover:text-amber-700'
                          onClick={() => openActionDialog(stase, 'edit')}
                        >
                          <Pencil className='size-5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-red-100 text-red-600 hover:bg-red-50 hover:text-red-700'
                          onClick={() => openActionDialog(stase, 'delete')}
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
              Halaman <span className='font-bold text-slate-900'>{currentPage}</span> dari{' '}
              <span className='font-bold text-slate-900'>{totalPages}</span>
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
      {selectedStase && (
        <>
          <EditStaseDialog
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
            stase={selectedStase}
            offerings={offerings}
          />
          <DeleteStaseDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            id={selectedStase.id}
            name={selectedStase.name}
          />
        </>
      )}
    </div>
  );
}
