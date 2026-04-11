'use client';

import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import EditStudentDialog from '@/components/dashboard/admin/student/EditStudentDialog';
import DeleteStudentDialog from '@/components/dashboard/admin/student/DeleteStudentDialog';
import DetailStudentDialog from '@/components/dashboard/admin/student/DetailStudentDialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PaginatedStudentsResponse, AcademicPeriod } from '@/types/student';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useTransition, useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { formatProdi, getStatusColor } from '@/lib/utils/student';

interface StudentTableProps {
  initialData: PaginatedStudentsResponse | null;
  searchParams: {
    page: number;
    search: string;
    prodi: string;
    status: string;
  };
  academicPeriods?: AcademicPeriod[];
}

export default function StudentTable({
  initialData,
  searchParams,
  academicPeriods = [],
}: StudentTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(sp.toString());

    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    if (key !== 'page') {
      params.set('page', '1');
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  // Handle Search Debounce
  useEffect(() => {
    if (debouncedSearchTerm !== searchParams.search) {
      updateFilter('search', debouncedSearchTerm);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm, searchParams.search]);

  const students = initialData?.data || [];
  const meta = initialData?.meta || { total: 0, page: 1, limit: 10, totalPages: 1 };

  return (
    <div className='relative flex flex-col gap-6'>
      {isPending && (
        <div className='absolute inset-0 z-10 flex items-center justify-center bg-white/40 backdrop-blur-[1px]'>
          <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-blue-600'></div>
        </div>
      )}

      <div className='flex flex-col flex-wrap gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between'>
        <div className='flex flex-1 flex-col gap-4 sm:flex-row sm:items-center'>
          <div className='relative w-full sm:max-w-xs'>
            <Search className='absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400' />
            <Input
              placeholder='Cari nama atau NIM...'
              className='h-10 w-full pl-9'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select
            defaultValue={searchParams.status || 'all'}
            onValueChange={(val) => updateFilter('status', val)}
          >
            <SelectTrigger className='h-10 w-full sm:w-[150px]'>
              <SelectValue placeholder='Semua Status' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>Semua Status</SelectItem>
              <SelectItem value='AKTIF'>Aktif</SelectItem>
              <SelectItem value='CUTI'>Cuti</SelectItem>
            </SelectContent>
          </Select>

          <Select
            defaultValue={searchParams.prodi || 'all'}
            onValueChange={(val) => updateFilter('prodi', val)}
          >
            <SelectTrigger className='h-10 w-full sm:w-[200px]'>
              <SelectValue placeholder='Semua Prodi' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>Semua Prodi</SelectItem>
              <SelectItem value='D3_KEPERAWATAN'>D3 Keperawatan</SelectItem>
              <SelectItem value='SARJANA_FARMASI'>S1 Farmasi</SelectItem>
              <SelectItem value='PENDIDIKAN_PROFESI_NERS'>Pendidikan Profesi Ners</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className='text-xs font-medium text-slate-500'>
          Menampilkan {(meta.page - 1) * meta.limit + (students.length > 0 ? 1 : 0)}-
          {Math.min(meta.page * meta.limit, meta.total)} dari {meta.total} mahasiswa
        </p>
      </div>

      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        <div className='min-h-[300px] overflow-x-auto'>
          <table className='w-full text-left text-sm whitespace-nowrap'>
            <thead className='border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-500 uppercase'>
              <tr>
                <th className='px-6 py-4'>NIM</th>
                <th className='px-6 py-4'>MAHASISWA</th>
                <th className='px-6 py-4'>PROGRAM STUDI</th>
                <th className='px-6 py-4 text-center'>PERIODE MASUK</th>
                <th className='px-6 py-4 text-center'>STATUS</th>
                <th className='px-6 py-4 text-center'>AKSI</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={6} className='p-0'>
                    <div className='flex h-[300px] items-center justify-center font-medium text-slate-500'>
                      Tidak ada data mahasiswa ditemukan
                    </div>
                  </td>
                </tr>
              ) : (
                students.map((row) => {
                  const ap =
                    row.academicPeriod ||
                    academicPeriods.find((p) => p.id === row.academicPeriodId);
                  const apName = ap ? ap.year.toString() : row.academicPeriodId || '-';
                  const studentProps = {
                    ...row,
                    programStudi: formatProdi(row.prodi),
                    academicPeriodName: apName,
                  };

                  return (
                    <tr key={row.id} className='hover:bg-slate-50'>
                      <td className='px-6 py-4 font-medium text-slate-700'>{row.nim}</td>
                      <td className='px-6 py-4'>
                        <p className='font-bold text-slate-900'>{row.name}</p>
                        <p className='text-xs text-slate-500'>{row.email}</p>
                      </td>
                      <td className='px-6 py-4'>
                        <span className='inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600'>
                          {studentProps.programStudi}
                        </span>
                      </td>
                      <td className='px-6 py-4 text-center font-medium text-slate-600'>{apName}</td>
                      <td className='px-6 py-4 text-center'>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(row.status)}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className='px-6 py-4 text-center'>
                        <div className='flex items-center justify-center gap-2'>
                          <DetailStudentDialog student={studentProps} />
                          <EditStudentDialog student={row} academicPeriods={academicPeriods} />
                          <DeleteStudentDialog student={studentProps} />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Details */}
        <div className='flex items-center justify-between border-t border-slate-200 px-6 py-4'>
          <Button
            variant='outline'
            size='sm'
            className='h-9 font-medium'
            disabled={meta.page <= 1}
            onClick={() => updateFilter('page', String(meta.page - 1))}
          >
            Previous
          </Button>
          <div className='hidden items-center gap-1 sm:flex'>
            <span className='text-sm text-slate-600'>
              Halaman {meta.page} dari {meta.totalPages || 1}
            </span>
          </div>
          <Button
            variant='outline'
            size='sm'
            className='h-9 font-medium'
            disabled={meta.page >= meta.totalPages}
            onClick={() => updateFilter('page', String(meta.page + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
