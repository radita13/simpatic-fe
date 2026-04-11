'use client';

import Link from 'next/link';
import { ArrowLeft, Layers, Calendar, GraduationCap } from 'lucide-react';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import AddGroupDialog from './AddGroupDialog';
import { Stase } from '@/types/stase';
import { Hospital } from '@/types/hospital';

interface StaseDetailHeaderProps {
  id: string;
  stase: Stase;
  hospitals: Hospital[];
}

export function StaseDetailHeader({ id, stase, hospitals }: StaseDetailHeaderProps) {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center justify-between'>
        <Breadcrumb>
          <BreadcrumbList className='text-xs font-bold tracking-wider uppercase'>
            <BreadcrumbItem>
              <BreadcrumbLink
                href='/dashboard/admin/stase'
                className='text-slate-400 transition-colors hover:text-blue-600'
              >
                STASE OVERVIEW
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className='text-slate-300' />
            <BreadcrumbItem>
              <span className='text-blue-600'>DETAIL STASE</span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link href='/dashboard/admin/stase'>
          <div className='group flex items-center gap-2 text-xs font-black text-slate-400 uppercase transition-colors hover:text-blue-600'>
            <ArrowLeft className='size-3.5 transition-transform group-hover:-translate-x-1' />
            Kembali ke Daftar Stase
          </div>
        </Link>
      </div>

      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div className='flex items-start gap-4'>
          <div className='mt-1 flex size-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200'>
            <Layers className='size-8' />
          </div>
          <div>
            <h1 className='text-2xl font-black tracking-tight text-slate-900 uppercase'>
              {stase.name}
            </h1>
            <div className='mt-2 flex flex-wrap gap-4'>
              <div className='flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 uppercase italic'>
                <GraduationCap className='size-4 text-blue-500' />
                {stase.courseOffering?.course.name}
              </div>
              <div className='flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 uppercase italic'>
                <Calendar className='size-4 text-amber-500' />
                {format(new Date(stase.startDate), 'dd MMM', { locale: localeId })} -{' '}
                {format(new Date(stase.endDate), 'dd MMM yyyy', { locale: localeId })}
              </div>
            </div>
          </div>
        </div>
        <AddGroupDialog staseId={id} hospitals={hospitals} />
      </div>
    </div>
  );
}
