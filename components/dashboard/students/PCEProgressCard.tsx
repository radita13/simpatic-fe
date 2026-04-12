'use client';

import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface PCEProgressCardProps {
  progress: number;
}

export default function PCEProgressCard({ progress }: PCEProgressCardProps) {
  return (
    <Card className='lg:col-span-2 border-none shadow-md'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <CheckCircle2 className='text-emerald-600 size-5' />
          Status Pra-Klinik (PCES)
        </CardTitle>
        <CardDescription>
          Akumulasi nilai dari seluruh mata kuliah dan ujian tahap.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <span className='text-sm font-bold text-slate-700'>Overall Progress</span>
            <span className='text-sm font-black text-slate-900'>{progress}%</span>
          </div>
          <div className='bg-slate-100 h-3 w-full rounded-full overflow-hidden'>
            <div 
              className='bg-emerald-500 h-full rounded-full transition-all duration-1000'
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className='text-[13px] text-slate-500 italic'>
            *Minimal 100% untuk dapat melanjutkan ke Tahap Klinik.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
