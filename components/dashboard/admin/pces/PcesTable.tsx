'use client';

import Link from 'next/link';
import { Search, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { useRouter } from 'next/navigation';
import { PcesTemplate } from '@/types/pces';
import EditPcesTemplateDialog from './EditPcesTemplateDialog';
import DeletePcesTemplateDialog from './DeletePcesTemplateDialog';

interface PcesTableProps {
  initialData: { data: PcesTemplate[]; meta: { totalItems: number; totalPages: number } };
  searchParams: {
    page: number;
    search: string;
    courseOfferingId?: string;
  };
}

export default function PcesTable({ initialData, searchParams }: PcesTableProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  const { data: templates, meta } = initialData;
  const totalPages = meta?.totalPages || 1;
  const currentPage = searchParams.page || 1;

  // Update URL on search
  useEffect(() => {
    if (debouncedSearch !== searchParams.search) {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (searchParams.courseOfferingId)
        params.set('courseOfferingId', searchParams.courseOfferingId);

      const newUrl = `/dashboard/admin/pces${params.toString() ? `?${params.toString()}` : ''}`;
      router.push(newUrl, { scroll: false });
    }
  }, [debouncedSearch, router, searchParams.search, searchParams.courseOfferingId]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (searchParams.courseOfferingId)
      params.set('courseOfferingId', searchParams.courseOfferingId);
    if (newPage > 1) params.set('page', newPage.toString());

    const newUrl = `/dashboard/admin/pces${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(newUrl, { scroll: false });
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
            placeholder='Cari nama template...'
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
          Template
        </div>
      </div>

      {/* Table Section */}
      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/50'>
                <th className='px-6 py-4 font-bold text-slate-700'>Nama Template SOP</th>
                <th className='px-6 py-4 font-bold text-slate-700'>Mata Kuliah</th>
                <th className='px-6 py-4 text-center font-bold text-slate-700'>Lulus Minimal</th>
                <th className='px-6 py-4 text-center font-bold text-slate-700'>Kategori</th>
                <th className='px-6 py-4 text-center font-bold text-slate-700'>Aksi</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {templates.length === 0 ? (
                <tr>
                  <td colSpan={5} className='h-32 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-500'>
                      <Search className='mb-2 size-8 text-slate-300' />
                      <p className='text-sm font-medium'>Tidak ada template PCES yang ditemukan.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                templates.map((template) => {
                  return (
                    <tr key={template.id} className='group transition-colors hover:bg-slate-50/80'>
                      <td className='px-6 py-4'>
                        <div>
                          <div className='font-bold text-slate-900 transition-colors group-hover:text-blue-600'>
                            {template.name}
                          </div>
                          <div className='line-clamp-1 text-xs text-slate-500'>
                            {template.description || 'Tidak ada deskripsi'}
                          </div>
                        </div>
                      </td>
                      <td className='px-6 py-4'>
                        <span className='inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600'>
                          {template.courseOffering?.course?.name || 'Mata Kuliah Tidak Diketahui'}
                        </span>
                      </td>
                      <td className='px-6 py-4 text-center'>
                        <span className='font-bold text-slate-900'>{template.minScore}</span>
                      </td>
                      <td className='px-6 py-4 text-center'>
                        <span className='rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-600'>
                          {template._count?.categories ?? template.categories?.length ?? 0} SOP
                        </span>
                      </td>
                      <td className='px-6 py-4'>
                        <div className='flex items-center justify-center gap-2'>
                          <Link href={`/dashboard/admin/pces/${template.id}`}>
                            <Button
                              size='icon'
                              variant='ghost'
                              className='size-9 cursor-pointer rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700'
                              title='Detail'
                            >
                              <Eye className='size-5' />
                            </Button>
                          </Link>
                          <EditPcesTemplateDialog template={template} />
                          <DeletePcesTemplateDialog id={template.id} />
                        </div>
                      </td>
                    </tr>
                  );
                })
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
    </div>
  );
}
