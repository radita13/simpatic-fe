import { Calendar, Book, Info } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface PcesDetailInfoProps {
  courseName: string;
  description: string;
  createdAt: string;
}

export default function PcesDetailInfo({ courseName, description, createdAt }: PcesDetailInfoProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Card className='rounded-2xl border-slate-200 bg-white p-6 shadow-sm'>
      <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider'>
            <Book className='size-3' />
            Mata Kuliah Offering
          </div>
          <p className='text-sm font-bold text-blue-600'>{courseName}</p>
        </div>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider'>
            <Info className='size-3' />
            Keterangan Template
          </div>
          <p className='text-sm font-bold tracking-tight text-slate-800 leading-relaxed'>
            {description}
          </p>
        </div>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider'>
            <Calendar className='size-3' />
            Tanggal Pembuatan
          </div>
          <p className='text-sm font-bold text-slate-800'>{formattedDate}</p>
        </div>
      </div>
    </Card>
  );
}
