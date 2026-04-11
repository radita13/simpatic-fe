'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Pencil, Trash2, Eye, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useDebounce } from '@/hooks/useDebounce';
import { Hospital } from '@/types/hospital';
import EditHospitalDialog from './EditHospitalDialog';
import DeleteHospitalDialog from './DeleteHospitalDialog';
import DetailHospitalDialog from './DetailHospitalDialog';

interface HospitalTableProps {
  initialData: {
    data: Hospital[];
    meta: { totalItems: number; totalPages: number };
  };
  searchParams: {
    page: number;
    search: string;
    deleted: boolean;
  };
}

export default function HospitalTable({ initialData, searchParams }: HospitalTableProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Dialog States
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);

  // Data extraction with safety fallback
  const hospitals = initialData?.data || [];
  const meta = initialData?.meta || { totalItems: 0, totalPages: 0 };
  const totalPages = meta?.totalPages || 1;
  const currentPage = searchParams.page || 1;

  // Sync search with URL
  useEffect(() => {
    if (debouncedSearch !== searchParams.search) {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (searchParams.deleted) params.set('deleted', 'true');

      const newUrl = `/dashboard/admin/hospitals${params.toString() ? '?' + params.toString() : ''}`;
      router.push(newUrl, { scroll: false });
    }
  }, [debouncedSearch, router, searchParams.search, searchParams.deleted]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (searchParams.deleted) params.set('deleted', 'true');
    if (newPage > 1) params.set('page', newPage.toString());

    const newUrl = `/dashboard/admin/hospitals${params.toString() ? '?' + params.toString() : ''}`;
    router.push(newUrl, { scroll: false });
  };

  const openActionDialog = (hospital: Hospital, action: 'edit' | 'delete' | 'detail') => {
    setSelectedHospital(hospital);
    if (action === 'edit') setIsEditOpen(true);
    if (action === 'delete') setIsDeleteOpen(true);
    if (action === 'detail') setIsDetailOpen(true);
  };

  return (
    <div className='flex flex-col gap-6'>
      {/* Filters Section */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='relative w-full sm:max-w-md'>
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
            <Search className='size-5 text-slate-400' />
          </div>
          <Input
            type='text'
            placeholder='Cari nama rumah sakit...'
            className='h-11 border-slate-200 bg-white pl-10 shadow-xs focus-visible:ring-blue-600'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
          Total{' '}
          <span className='rounded-md bg-blue-100 px-2 py-0.5 text-blue-700'>
            {meta?.totalItems || 0}
          </span>{' '}
          Rumah Sakit
        </div>
      </div>

      {/* Table Section */}
      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/50'>
                <th className='px-6 py-4 text-[15px] font-black text-slate-700'>
                  Nama Rumah Sakit
                </th>
                <th className='px-6 py-4 text-[15px] font-black text-slate-700'>Koordinat GPS</th>
                <th className='px-6 py-4 text-center text-[15px] font-black text-slate-700'>
                  Radius Presensi
                </th>
                <th className='px-6 py-4 text-center text-[15px] font-black text-slate-700'>
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {hospitals.length === 0 ? (
                <tr>
                  <td colSpan={4} className='h-32 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-500'>
                      <Search className='mb-2 size-8 text-slate-300' />
                      <p className='text-sm font-medium'>
                        Tidak ada data rumah sakit yang ditemukan.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                hospitals.map((hospital) => (
                  <tr key={hospital.id} className='group transition-colors hover:bg-slate-50/50'>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
                          <Building2 className='size-5' />
                        </div>
                        <div className='text-sm font-bold text-slate-900 transition-colors duration-200 group-hover:text-blue-600'>
                          {hospital.name}
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
                        <MapPin className='size-4 text-slate-400' />
                        {hospital.latitude}, {hospital.longitude}
                      </div>
                    </td>
                    <td className='px-6 py-4 text-center'>
                      <span className='inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600'>
                        {hospital.radius} Meter
                      </span>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center justify-center gap-2'>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-blue-100 text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                          title='Detail'
                          onClick={() => openActionDialog(hospital, 'detail')}
                        >
                          <Eye className='size-5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-amber-100 text-amber-600 hover:bg-amber-50 hover:text-amber-700'
                          title='Edit'
                          onClick={() => openActionDialog(hospital, 'edit')}
                        >
                          <Pencil className='size-5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-md bg-red-100 text-red-600 hover:bg-red-50 hover:text-red-700'
                          title='Hapus'
                          onClick={() => openActionDialog(hospital, 'delete')}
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
      {selectedHospital && (
        <>
          <DetailHospitalDialog
            open={isDetailOpen}
            onOpenChange={setIsDetailOpen}
            hospital={selectedHospital}
          />
          <EditHospitalDialog
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
            hospital={selectedHospital}
          />
          <DeleteHospitalDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            id={selectedHospital.id}
            name={selectedHospital.name}
          />
        </>
      )}
    </div>
  );
}
