'use client';

import { useState } from 'react';
import { Pencil, Trash2, X, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TableCell, TableRow } from '@/components/ui/table';
import { StaseSubIndicator } from '@/types/stase';

interface SubIndicatorRowProps {
  sub: StaseSubIndicator;
  isActionLoading: string | null;
  onUpdate: (id: string, data: { name: string; weight: number }) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

export default function SubIndicatorRow({
  sub,
  isActionLoading,
  onUpdate,
  onDelete,
}: SubIndicatorRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(sub.name);
  const [editWeight, setEditWeight] = useState(sub.weight);

  const handleSave = async () => {
    if (editWeight < 0 || editWeight > 100) {
      return toast.error('Bobot harus antara 0 - 100%');
    }
    const success = await onUpdate(sub.id, { name: editName, weight: editWeight });
    if (success) setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(sub.name);
    setEditWeight(sub.weight);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <TableRow className='bg-amber-50/30 transition-colors hover:bg-amber-50/50'>
        <TableCell className='px-6 py-3'>
          <Input
            className='h-9 border-slate-200 bg-white font-bold focus:ring-amber-500'
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            autoFocus
          />
        </TableCell>
        <TableCell className='px-6 py-3'>
          <Input
            type='number'
            min={0}
            max={100}
            className='h-9 border-slate-200 bg-white text-center font-black focus:ring-amber-500'
            value={editWeight}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val >= 0 && val <= 100) setEditWeight(val);
            }}
          />
        </TableCell>
        <TableCell className='w-32 px-6 py-3'>
          <div className='flex items-center justify-end gap-1.5'>
            <Button
              size='icon'
              className='size-8 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600'
              onClick={handleSave}
              disabled={isActionLoading === `update-sub-${sub.id}`}
            >
              {isActionLoading === `update-sub-${sub.id}` ? (
                <Loader2 className='size-3.5 animate-spin' />
              ) : (
                <Check className='size-4' />
              )}
            </Button>
            <Button
              variant='ghost'
              size='icon'
              className='size-8 rounded-lg text-slate-400 hover:bg-slate-100'
              onClick={handleCancel}
            >
              <X className='size-4' />
            </Button>
          </div>
        </TableCell>
      </TableRow>
    );
  }

  return (
    <TableRow className='group transition-colors hover:bg-slate-50/80'>
      <TableCell className='px-6 py-4'>
        <span className='font-bold text-slate-700'>{sub.name}</span>
      </TableCell>
      <TableCell className='px-6 py-4 text-center'>
        <div className='ml-auto flex h-7 w-fit min-w-14 items-center justify-end rounded-lg bg-blue-50 px-2 font-black text-blue-600'>
          <span className='text-xs'>{sub.weight}</span>
          <span className='ml-0.5 text-[10px]'>%</span>
        </div>
      </TableCell>
      <TableCell className='w-32 px-6 py-4'>
        <div className='flex items-center justify-end gap-1.5 transition-opacity'>
          <Button
            variant='ghost'
            size='icon'
            className='size-8 rounded-md bg-amber-100 text-amber-600 hover:bg-amber-50 hover:text-amber-700'
            title='Edit'
            onClick={() => setIsEditing(true)}
          >
            <Pencil className='size-4' />
          </Button>
          <Button
            variant='ghost'
            size='icon'
            className='size-8 rounded-md bg-red-100 text-red-600 hover:bg-red-50 hover:text-red-700'
            title='Hapus'
            disabled={isActionLoading === `delete-sub-${sub.id}`}
            onClick={() => onDelete(sub.id)}
          >
            {isActionLoading === `delete-sub-${sub.id}` ? (
              <Loader2 className='size-4 animate-spin' />
            ) : (
              <Trash2 className='size-4' />
            )}
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
