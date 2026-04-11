'use client';

import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Network, 
  Search, 
  Users,
  AlertCircle
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import AssignClassDialog from './AssignClassDialog';

// Mock types
interface PlottingData {
  id: string;
  student: {
    id: string;
    name: string;
    nim: string;
    prodi: string;
    academicPeriod: { year: number };
  };
  currentClass: {
    id: string;
    name: string;
  } | null;
}

interface PlottingTableProps {
  initialData: {
    data: PlottingData[];
    meta: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  searchParams: { [key: string]: string | undefined };
}

export default function PlottingTable({ initialData, searchParams }: PlottingTableProps) {
  const { data: students, meta } = initialData;
  const router = useRouter();
  const pathname = usePathname();

  // Search State
  const initialSearch = typeof searchParams.search === 'string' ? searchParams.search : '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Update URL function
  useEffect(() => {
    if (debouncedSearch !== initialSearch) {
      const params = new URLSearchParams(window.location.search);
      if (debouncedSearch) {
        params.set('search', debouncedSearch);
      } else {
        params.delete('search');
      }
      params.delete('page'); // Reset pagination to page 1 on search
      router.push(`${pathname}?${params.toString()}`);
    }
  }, [debouncedSearch, initialSearch, pathname, router]);

  // Render formatters
  const formatProdi = (prodi: string) => {
    return prodi.replace(/_/g, ' ');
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
            placeholder='Cari nama mahasiswa atau NIM...'
            className='h-11 border-slate-200 bg-white pl-10 shadow-xs focus-visible:ring-blue-600'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
          Total{' '}
          <span className='rounded-md bg-blue-100 px-2 py-0.5 text-blue-700'>
            {(meta?.total as number) || 0}
          </span>{' '}
          Mahasiswa
        </div>
      </div>

      {/* Table Section */}
      <div className='relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <div className='overflow-x-auto'>
          <Table>
            <TableHeader className='bg-slate-50/80'>
              <TableRow className='hover:bg-transparent'>
                <TableHead className='w-[250px] font-bold text-slate-900'>Mahasiswa</TableHead>
                <TableHead className='font-bold text-slate-900'>Prodi & Angkatan</TableHead>
                <TableHead className='font-bold text-slate-900'>Kelas Saat Ini</TableHead>
                <TableHead className='w-[150px] text-right font-bold text-slate-900'>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.length > 0 ? (
                students.map((item) => (
                  <TableRow key={item.id} className='group transition-colors'>
                    <TableCell>
                      <div className='flex flex-col'>
                        <span className='font-bold text-slate-900'>{item.student.name}</span>
                        <span className='mt-0.5 text-xs font-medium text-slate-500'>
                          {item.student.nim}
                        </span>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className='flex flex-col gap-1.5'>
                        <Badge variant='outline' className='w-fit border-blue-200 bg-blue-50 text-[10px] font-bold text-blue-700 hover:bg-blue-50'>
                          {formatProdi(item.student.prodi)}
                        </Badge>
                        <span className='text-xs font-bold text-slate-600'>
                          Angkatan {item.student.academicPeriod?.year}
                        </span>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      {item.currentClass ? (
                         <div className='flex items-center gap-2'>
                           <div className='flex size-8 items-center justify-center rounded-lg bg-green-50'>
                              <Users className='size-4 text-green-600' />
                           </div>
                           <span className='font-bold text-green-700'>{item.currentClass.name}</span>
                         </div>
                      ) : (
                         <div className='flex items-center gap-2'>
                           <div className='flex size-8 items-center justify-center rounded-lg bg-slate-50'>
                              <AlertCircle className='size-4 text-slate-400' />
                           </div>
                           <span className='text-sm font-bold italic text-slate-400'>Belum Diplot</span>
                         </div>
                      )}
                    </TableCell>
                    
                    <TableCell className='text-right'>
                       <AssignClassDialog 
                          student={{
                             id: item.student.id,
                             name: item.student.name,
                             nim: item.student.nim,
                             prodi: item.student.prodi
                          }}
                          currentClassId={item.currentClass?.id}
                       />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className='h-40 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-400'>
                      <Network className='mb-2 size-10 opacity-20' />
                      <p className='font-bold'>Tidak ada data mahasiswa ditemukan</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
