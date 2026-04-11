'use client';

import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CourseOffering } from '@/types/course';

interface StaseFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedOfferingId: string;
  offerings: CourseOffering[];
  onOfferingFilter: (id: string | null) => void;
  totalItems: number;
}

export function StaseFilters({
  searchTerm,
  onSearchChange,
  selectedOfferingId,
  offerings,
  onOfferingFilter,
  totalItems,
}: StaseFiltersProps) {
  const getOfferingName = (id: string) => {
    const offering = offerings.find((o) => o.id === id);
    return offering ? offering.course.name : 'Semua Offering';
  };

  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div className='flex w-full flex-col gap-3 sm:max-w-2xl sm:flex-row'>
        <div className='relative flex-1'>
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
            <Search className='size-5 text-slate-400' />
          </div>
          <Input
            type='text'
            placeholder='Cari nama gelombang stase...'
            className='h-11 border-slate-200 bg-white pl-10 shadow-xs focus-visible:ring-blue-600'
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant='outline'
              className='h-11 cursor-pointer border-slate-200 bg-white px-4 font-semibold text-slate-700 hover:bg-slate-50'
            >
              <Filter className='mr-2 size-4' />
              {selectedOfferingId ? getOfferingName(selectedOfferingId) : 'Filter Mata Kuliah'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align='start'
            className='w-[280px] rounded-xl border-slate-200 p-1.5 shadow-xl'
          >
            <DropdownMenuLabel className='text-[10px] font-black tracking-widest text-slate-400 uppercase'>
              Pilih Mata Kuliah (Offering)
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onOfferingFilter(null)}
              className='cursor-pointer rounded-lg p-2 font-bold focus:bg-blue-50 focus:text-blue-700'
            >
              Semua Mata Kuliah
            </DropdownMenuItem>
            {offerings.map((offering) => (
              <DropdownMenuItem
                key={offering.id}
                onClick={() => onOfferingFilter(offering.id)}
                className='mt-0.5 cursor-pointer rounded-lg p-2 focus:bg-blue-50 focus:text-blue-700'
              >
                <div className='flex flex-col'>
                  <span className='text-sm font-bold'>{offering.course.name}</span>
                  <span className='text-[10px] text-slate-500'>
                    {offering.academicPeriod.year} - {offering.academicPeriod.semester === 1 ? 'Ganjil' : 'Genap'}
                  </span>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className='flex items-center gap-2 text-sm font-semibold text-slate-500'>
        Total{' '}
        <span className='rounded-md bg-blue-100 px-2 py-0.5 text-blue-700'>
          {totalItems}
        </span>{' '}
        Gelombang
      </div>
    </div>
  );
}
