'use client';

import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { AcademicPeriod } from '@/types/student';
import { useClientPagination } from '@/hooks/useClientPagination';
import EditAcademicPeriodDialog from './EditAcademicPeriodDialog';
import DeleteAcademicPeriodDialog from './DeleteAcademicPeriodDialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface AcademicPeriodTableProps {
  data: AcademicPeriod[];
}

export default function AcademicPeriodTable({ data }: AcademicPeriodTableProps) {
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const { currentPage, totalPages, paginatedData, filteredData, setCurrentPage } =
    useClientPagination({
      data,
      itemsPerPage: 10,
      filterFn: (d) => selectedYear === 'all' || d.year.toString() === selectedYear,
    });

  const uniqueYears = Array.from(new Set(data.map((d) => d.year))).sort((a, b) => b - a);

  return (
    <div className='relative flex flex-col gap-6'>
      <div className='flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm'>
        <Select
          value={selectedYear}
          onValueChange={(val) => {
            setSelectedYear(val);
            setCurrentPage(1);
          }}
        >
          <SelectTrigger className='w-[180px] bg-white'>
            <SelectValue placeholder='Semua Tahun' />
          </SelectTrigger>
          <SelectContent className='max-h-[200px]'>
            <SelectItem value='all'>Semua Tahun</SelectItem>
            {uniqueYears.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className='text-sm font-medium text-slate-500'>
          Tampil {paginatedData.length} dari {filteredData.length} data
        </div>
      </div>

      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        <div className='overflow-x-auto'>
          <table className='w-full text-left text-sm whitespace-nowrap'>
            <thead className='border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-500 uppercase'>
              <tr>
                <th className='px-6 py-4'>TAHUN AJARAN & SEMESTER</th>
                <th className='px-6 py-4 text-center'>STATUS</th>
                <th className='px-6 py-4 text-center'>AKSI</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={3} className='px-6 py-12 text-center text-slate-500'>
                    Belum ada data periode akademik
                  </td>
                </tr>
              ) : (
                paginatedData.map((row) => (
                  <tr key={row.id} className='hover:bg-slate-50'>

                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        <div className='flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
                          <Calendar className='size-5' />
                        </div>
                        <div>
                          <p className='font-bold text-slate-900'>Tahun Ajaran {row.year}</p>
                          <p className='text-xs text-slate-500'>
                            Semester {row.semester}{' '}
                            {row.semester % 2 === 0 ? '(Genap)' : '(Ganjil)'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4 text-center'>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          row.isActive
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {row.isActive ? 'AKTIF' : 'TIDAK AKTIF'}
                      </span>
                    </td>
                    <td className='px-6 py-4 text-center'>
                      <div className='flex items-center justify-center gap-2'>
                        <EditAcademicPeriodDialog period={row} />
                        <DeleteAcademicPeriodDialog period={row} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className='border-t border-slate-200 bg-slate-50/50 py-4'>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className={
                      currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'
                    }
                  />
                </PaginationItem>
                <span className='px-4 text-sm font-medium text-slate-600'>
                  Halaman {currentPage} dari {totalPages}
                </span>
                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    className={
                      currentPage === totalPages
                        ? 'pointer-events-none opacity-50'
                        : 'cursor-pointer'
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </div>
  );
}
