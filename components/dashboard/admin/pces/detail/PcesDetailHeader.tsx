'use client';

import { ListTodo, ArrowLeft, Target } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';

interface PcesDetailHeaderProps {
  title: string;
  minScore: number;
}

export default function PcesDetailHeader({ title, minScore }: PcesDetailHeaderProps) {
  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-center justify-between'>
        <Breadcrumb>
          <BreadcrumbList className='text-xs font-bold tracking-wider uppercase'>
            <BreadcrumbItem>
              <BreadcrumbLink
                href='/dashboard/admin/pces'
                className='text-slate-400 transition-colors hover:text-blue-600'
              >
                PCES Templates
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className='text-slate-300' />
            <BreadcrumbItem>
              <span className='text-blue-600'>Detail Template</span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link href='/dashboard/admin/pces'>
          <div className='group flex items-center gap-2 text-xs font-black text-slate-400 uppercase transition-colors hover:text-blue-600'>
            <ArrowLeft className='size-3.5 transition-transform group-hover:-translate-x-1' />
            Kembali ke Daftar
          </div>
        </Link>
      </div>

      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex items-center gap-4'>
          <div className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 shadow-xs'>
            <ListTodo className='size-7 stroke-[2.5]' />
          </div>
          <div>
            <h2 className='text-2xl font-black tracking-tight text-slate-900 uppercase'>{title}</h2>
            <div className='mt-1 flex items-center gap-2'>
              <span className='rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-500 uppercase'>
                SOP Template
              </span>
            </div>
          </div>
        </div>

        <div className='flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 shadow-xs'>
          <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white'>
            <Target className='size-5' />
          </div>
          <div>
            <p className='text-[10px] leading-none font-black text-blue-600 uppercase'>
              Batas Kelulusan
            </p>
            <p className='mt-1 text-xl leading-none font-black text-slate-900'>{minScore}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
