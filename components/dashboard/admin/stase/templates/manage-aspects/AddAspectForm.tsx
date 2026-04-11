'use client';

import { useState } from 'react';
import { Loader2, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AddAspectFormProps {
  onAdd: (name: string) => Promise<boolean>;
  isActionLoading: string | null;
}

export default function AddAspectForm({ onAdd, isActionLoading }: AddAspectFormProps) {
  const [name, setName] = useState('');

  const handleAdd = async () => {
    if (!name.trim()) return;
    const success = await onAdd(name);
    if (success) setName('');
  };

  return (
    <div className='rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center transition-all hover:border-slate-300 hover:bg-slate-50/50'>
      <div className='mx-auto max-w-sm space-y-4'>
        <div className='flex flex-col items-center justify-center space-y-1'>
          <Label className='text-center text-[13px] font-black tracking-widest text-slate-400 uppercase'>
            Tambah Aspek Penilaian Baru
          </Label>
          <p className='text-center text-xs font-medium text-slate-400'>
            Tambahkan kategori penilaian seperti Sikap, Keterampilan, dll.
          </p>
        </div>
        <div className='flex gap-2'>
          <Input
            placeholder='Nama aspek...'
            className='h-11 border-slate-200 bg-white font-bold focus:ring-blue-600'
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <Button
            className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white shadow-md hover:bg-blue-700 active:scale-95'
            disabled={isActionLoading === 'add-aspect'}
            onClick={handleAdd}
          >
            {isActionLoading === 'add-aspect' ? (
              <Loader2 className='size-4 animate-spin' />
            ) : (
              <>
                <PlusCircle className='size-4 stroke-3' />
                Tambah
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
