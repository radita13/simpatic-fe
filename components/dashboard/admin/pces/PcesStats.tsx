import { FileText, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function PcesStats() {
  return (
    <div className='mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8'>
      <Card className='flex flex-row items-center gap-6 rounded-2xl border border-slate-200 p-6 shadow-sm'>
        <div className='flex size-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600'>
          <FileText className='size-6' />
        </div>
        <div>
          <p className='text-xs font-bold tracking-wider text-slate-500 uppercase'>
            Total Template
          </p>
          <h3 className='text-4xl font-black text-slate-900'>45</h3>
        </div>
      </Card>

      <Card className='flex flex-row items-center gap-6 rounded-2xl border border-slate-200 p-6 shadow-sm'>
        <div className='flex size-14 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600'>
          <CheckCircle2 className='size-6' />
        </div>
        <div>
          <p className='text-xs font-bold tracking-wider text-slate-500 uppercase'>Total SOP</p>
          <h3 className='text-4xl font-black text-slate-900'>312</h3>
        </div>
      </Card>
    </div>
  );
}
