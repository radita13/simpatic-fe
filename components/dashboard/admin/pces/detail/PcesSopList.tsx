'use client';

import { ListTodo, ArrowLeft, Info, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AddSopDialog from '@/components/dashboard/admin/pces/AddSopDialog';
import EditSopDialog from '@/components/dashboard/admin/pces/EditSopDialog';

import { PCES_SOP_ITEMS } from '@/lib/constants/pces';

export default function PcesSopList() {
  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-center gap-3'>
        <ListTodo className='size-6 stroke-[2.5] text-blue-600' />
        <h3 className='text-xl font-bold text-slate-900'>Daftar SOP Item</h3>
      </div>

      <Card className='overflow-hidden rounded-xl border border-slate-200 bg-white py-0 shadow-sm'>
        <div className='overflow-x-auto'>
          <table className='w-full text-left text-sm whitespace-nowrap md:whitespace-normal'>
            <thead className='border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-500 uppercase'>
              <tr>
                <th className='w-16 px-6 py-4'>No</th>
                <th className='px-6 py-4'>Deskripsi SOP</th>
                <th className='w-48 px-6 py-4 text-center'>Skor</th>
                <th className='w-48 px-6 py-4 text-center'>Aksi</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {PCES_SOP_ITEMS.map((item) => (
                <tr key={item.id} className='hover:bg-slate-50'>
                  <td className='px-6 py-4 font-bold text-slate-400'>{item.id}</td>
                  <td className='px-6 py-4 font-bold text-slate-700'>{item.desc}</td>
                  <td className='px-6 py-4'>
                    <div className='flex items-center justify-center gap-3'>
                      <span className='flex size-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-bold text-slate-600'>
                        1
                      </span>
                      <div className='h-1 w-12 shrink-0 rounded-full bg-blue-600'></div>
                      <span className='flex size-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[11px] font-bold text-blue-600 shadow-sm shadow-blue-200/50'>
                        {item.score}
                      </span>
                    </div>
                  </td>
                  <td className='px-6 py-4 text-center'>
                    <div className='flex items-center justify-center gap-3'>
                      <EditSopDialog initialDesc={item.desc} />
                      <button className='cursor-pointer rounded-md bg-gray-300/50 p-2 text-red-600 transition-colors hover:text-red-400'>
                        <Trash2 className='size-5' />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className='mt-2 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row'>
        <div className='flex items-center gap-3 text-sm text-slate-500'>
          <Info className='size-5 text-slate-400' />
          <span>
            Total: <strong className='text-slate-900'>{PCES_SOP_ITEMS.length} SOP Items</strong>
          </span>
        </div>
        <div className='grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto'>
          <Link href='/dashboard/admin/pces' className='w-full'>
            <Button
              variant='outline'
              className='h-10 w-full gap-2 border-slate-200 px-1 font-bold hover:bg-slate-50 sm:px-5'
            >
              <ArrowLeft className='size-4' />
              Kembali
            </Button>
          </Link>
          <AddSopDialog />
        </div>
      </Card>
    </div>
  );
}
