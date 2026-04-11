'use client';

import { useState, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Settings2, Save } from 'lucide-react';
import { updatePcesThresholdAction } from '@/app/actions/admin/pces';
import { toast } from 'sonner';
import { cn } from '@/lib/utils/utils';

interface PcesThresholdSectionProps {
  currentThreshold: number;
  academicPeriodId: string;
  academicPeriodName: string;
}

export default function PcesThresholdSection({
  currentThreshold,
  academicPeriodId,
  academicPeriodName,
}: PcesThresholdSectionProps) {
  const [threshold, setThreshold] = useState(currentThreshold);
  const [isPending, startTransition] = useTransition();
  const [isFocused, setIsFocused] = useState(false);

  const handleSave = () => {
    if (isNaN(threshold) || threshold < 0 || threshold > 100) {
      toast.error('Batas nilai harus berada di antara 0 - 100');
      return;
    }

    startTransition(async () => {
      const result = await updatePcesThresholdAction({
        academicPeriodId,
        threshold,
      });

      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <Card className='gap-0 overflow-hidden rounded-2xl border-slate-200 py-0 shadow-sm'>
      <CardHeader className='flex flex-row items-center border-b border-slate-100 bg-slate-50/50 px-6 py-4 pt-6'>
        <CardTitle className='flex flex-row items-center gap-3 text-lg leading-none font-black tracking-tight text-slate-900 uppercase'>
          <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600'>
            <Settings2 className='size-5 stroke-[2.5]' />
          </div>
          Pengaturan Ambang Batas Kelulusan
        </CardTitle>
      </CardHeader>
      <CardContent className='p-6'>
        <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
          <div className='flex-1 space-y-4'>
            <div>
              <p className='text-sm font-bold text-slate-800'>{academicPeriodName}</p>
              <p className='text-xs text-slate-500'>
                Menentukan batas nilai rata-rata (Kuis + PCES) untuk kelulusan Pra-Klinik.
              </p>
            </div>
            <div className='flex max-w-[200px] flex-col gap-2'>
              <Label
                htmlFor='threshold'
                className='text-[10px] font-black text-slate-400 uppercase'
              >
                Batas Nilai (0-100)
              </Label>
              <div className='group relative flex h-11 w-fit min-w-[120px] items-center rounded-md border border-slate-200 bg-slate-50/50 px-4 font-bold transition-all focus-within:ring-2 focus-within:ring-blue-600'>
                <div className='relative flex items-center pr-1'>
                  <span className='pointer-events-none invisible whitespace-pre' aria-hidden='true'>
                    {threshold || '0'}
                  </span>

                  <input
                    id='threshold'
                    type='number'
                    step='0.1'
                    min='0'
                    max='100'
                    required
                    value={threshold}
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className='absolute inset-0 w-full [appearance:textfield] border-none bg-transparent p-0 outline-none focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
                    disabled={isPending}
                  />
                </div>

                {/* The % Symbol - Follows the mirror */}
                <span
                  className={cn(
                    'pointer-events-none ml-0.5 text-sm font-black transition-all duration-200',
                    isFocused
                      ? 'translate-x-1 opacity-0'
                      : 'text-slate-400 opacity-100 group-hover:translate-x-1 group-hover:opacity-0',
                  )}
                >
                  %
                </span>
              </div>
            </div>
          </div>
          <Button
            onClick={handleSave}
            disabled={isPending}
            className='h-11 cursor-pointer bg-amber-600 px-6 font-bold text-white shadow-sm hover:bg-amber-700'
          >
            <Save className='mr-2 size-4' />
            {isPending ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
