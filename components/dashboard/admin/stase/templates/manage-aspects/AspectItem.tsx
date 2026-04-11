'use client';

import { useState } from 'react';
import { Pencil, Trash2, X, Check, Loader2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StaseAspect } from '@/types/stase';
import SubIndicatorTable from './SubIndicatorTable';
import DeleteAspectDialog from './DeleteAspectDialog';

interface AspectItemProps {
  aspect: StaseAspect;
  isActionLoading: string | null;
  onUpdateAspect: (id: string, name: string) => Promise<boolean>;
  onDeleteAspect: (id: string) => Promise<boolean>;
  onAddSub: (aspectId: string, data: { name: string; weight: number }) => Promise<boolean>;
  onUpdateSub: (id: string, data: { name: string; weight: number }) => Promise<boolean>;
  onDeleteSub: (id: string) => Promise<boolean>;
}

export default function AspectItem({
  aspect,
  isActionLoading,
  onUpdateAspect,
  onDeleteAspect,
  onAddSub,
  onUpdateSub,
  onDeleteSub,
}: AspectItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(aspect.name);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleSave = async () => {
    const success = await onUpdateAspect(aspect.id, editName);
    if (success) setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(aspect.name);
    setIsEditing(false);
  };

  const handleDeleteConfirm = async () => {
    const success = await onDeleteAspect(aspect.id);
    if (success) setIsDeleteOpen(false);
  };

  return (
    <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-slate-300'>
      <div className='flex items-center justify-between border-b border-slate-100 bg-slate-50/30 px-6 py-4'>
        <div className='flex flex-1 items-center gap-3'>
          <div className='flex size-9 items-center justify-center rounded-lg bg-blue-100/50 text-blue-600'>
            <BookOpen className='size-5' />
          </div>
          
          {isEditing ? (
            <div className='flex flex-1 items-center gap-2'>
              <Input
                className='h-9 max-w-md border-slate-200 bg-white font-bold focus:ring-blue-600'
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              />
              <Button
                size='icon'
                className='size-8 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600'
                onClick={handleSave}
                disabled={isActionLoading === `update-aspect-${aspect.id}`}
              >
                {isActionLoading === `update-aspect-${aspect.id}` ? (
                  <Loader2 className='size-3.5 animate-spin' />
                ) : (
                  <Check className='size-4' />
                )}
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='size-8 rounded-lg text-slate-400'
                onClick={handleCancel}
              >
                <X className='size-4' />
              </Button>
            </div>
          ) : (
            <div className='flex items-center gap-2'>
              <h3 className='text-[15px] font-bold text-slate-900'>{aspect.name}</h3>
              <Button
                variant='ghost'
                size='icon'
                className='size-7 rounded-md text-slate-300 hover:bg-slate-100 hover:text-blue-600'
                onClick={() => setIsEditing(true)}
              >
                <Pencil className='size-3.5' />
              </Button>
            </div>
          )}
        </div>
        
        <div className='flex items-center gap-2'>
          <Button
            variant='ghost'
            size='sm'
            className='h-8 cursor-pointer rounded-lg font-bold text-red-500 hover:bg-red-50 hover:text-red-600'
            disabled={isActionLoading === `delete-aspect-${aspect.id}`}
            onClick={() => setIsDeleteOpen(true)}
          >
            {isActionLoading === `delete-aspect-${aspect.id}` ? (
              <Loader2 className='mr-2 size-4 animate-spin' />
            ) : (
              <Trash2 className='mr-2 size-4' />
            )}
            Hapus Aspek
          </Button>
        </div>
      </div>

      <div className='p-6'>
        <SubIndicatorTable
          aspect={aspect}
          isActionLoading={isActionLoading}
          onAddSub={onAddSub}
          onUpdateSub={onUpdateSub}
          onDeleteSub={onDeleteSub}
        />
      </div>

      <DeleteAspectDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        name={aspect.name}
        onConfirm={handleDeleteConfirm}
        isLoading={isActionLoading === `delete-aspect-${aspect.id}`}
      />
    </div>
  );
}
