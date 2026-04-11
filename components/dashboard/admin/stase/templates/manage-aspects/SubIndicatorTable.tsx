'use client';

import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';
import { StaseAspect } from '@/types/stase';
import SubIndicatorRow from './SubIndicatorRow';

interface SubIndicatorTableProps {
  aspect: StaseAspect;
  isActionLoading: string | null;
  onAddSub: (aspectId: string, data: { name: string; weight: number }) => Promise<boolean>;
  onUpdateSub: (id: string, data: { name: string; weight: number }) => Promise<boolean>;
  onDeleteSub: (id: string) => Promise<boolean>;
}

export default function SubIndicatorTable({
  aspect,
  isActionLoading,
  onAddSub,
  onUpdateSub,
  onDeleteSub,
}: SubIndicatorTableProps) {
  const [newName, setNewName] = useState('');
  const [newWeight, setNewWeight] = useState(0);

  const handleAdd = async () => {
    if (!newName.trim()) return;
    if (newWeight < 0 || newWeight > 100) {
      return toast.error('Bobot harus antara 0 - 100%');
    }
    const success = await onAddSub(aspect.id, { name: newName, weight: newWeight });
    if (success) {
      setNewName('');
      setNewWeight(0);
    }
  };

  return (
    <div className='overflow-hidden rounded-xl border border-slate-200 bg-white'>
      <Table>
        <TableHeader className='bg-slate-50/50'>
          <TableRow className='hover:bg-transparent'>
            <TableHead className='px-6 py-3 text-[11px] font-black tracking-widest text-slate-500 uppercase'>
              Sub-Indikator
            </TableHead>
            <TableHead className='w-32 px-6 py-3 text-center text-[11px] font-black tracking-widest text-slate-500 uppercase'>
              Bobot (%)
            </TableHead>
            <TableHead className='w-32 px-6 py-3 text-right text-[11px] font-black tracking-widest text-slate-500 uppercase'>
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {aspect.subIndicators?.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={3}
                className='h-20 text-center text-xs font-bold text-slate-400 italic'
              >
                Belum ada sub-indikator. Tambahkan di bawah.
              </TableCell>
            </TableRow>
          ) : (
            aspect.subIndicators?.map((sub) => (
              <SubIndicatorRow
                key={sub.id}
                sub={sub}
                isActionLoading={isActionLoading}
                onUpdate={onUpdateSub}
                onDelete={onDeleteSub}
              />
            ))
          )}

          {/* New Sub-indicator Form Row */}
          <TableRow className='bg-blue-50/20'>
            <TableCell className='px-6 py-3'>
              <Input
                placeholder='Tambah sub-indikator baru...'
                className='h-9 border-slate-200 bg-white text-sm font-medium focus:ring-blue-600'
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              />
            </TableCell>
            <TableCell className='px-6 py-3'>
              <Input
                type='number'
                min={0}
                max={100}
                placeholder='%'
                className='h-9 border-slate-200 bg-white text-center text-sm font-black focus:ring-blue-600'
                value={newWeight || ''}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= 0 && val <= 100) setNewWeight(val);
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              />
            </TableCell>
            <TableCell className='w-32 px-6 py-3'>
              <div className='flex justify-end'>
                <Button
                  size='icon'
                  className='size-9 rounded-lg bg-blue-600 shadow-md transition-all hover:bg-blue-700 hover:shadow-lg active:scale-95'
                  disabled={isActionLoading === `add-sub-${aspect.id}`}
                  onClick={handleAdd}
                >
                  {isActionLoading === `add-sub-${aspect.id}` ? (
                    <Loader2 className='size-4 animate-spin' />
                  ) : (
                    <Plus className='size-5' />
                  )}
                </Button>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
