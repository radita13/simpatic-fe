'use client';

import { Search, GraduationCap, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { PraKlinikGraduation } from '@/types/pces';

interface EligibleStudentsTableProps {
  data: PraKlinikGraduation[];
}

export default function EligibleStudentsTable({ data }: EligibleStudentsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter((row) =>
    row.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.studentNim.includes(searchTerm) ||
    row.prodi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getProdiLabel = (prodi: string) => {
    const labels: Record<string, string> = {
      D3_KEPERAWATAN: 'D3 Keperawatan',
      SARJANA_FARMASI: 'S1 Farmasi',
      PENDIDIKAN_PROFESI_NERS: 'Profesi Ners',
    };
    return labels[prodi] || prodi.replace('_', ' ');
  };

  return (
    <div className='flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='relative w-full sm:max-w-md'>
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4'>
            <Search className='size-5 text-slate-400' />
          </div>
          <Input
            type='text'
            placeholder='Cari Nama, NIM, atau Prodi...'
            className='h-12 border-slate-200 bg-white pl-12 shadow-sm rounded-xl focus-visible:ring-blue-600 focus-visible:border-blue-600'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className='flex items-center gap-3 px-4 py-2 bg-slate-100 rounded-xl text-sm font-bold text-slate-600'>
          Total
          <span className='flex size-6 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white'>
            {filteredData.length}
          </span>
          Mahasiswa Lulus
        </div>
      </div>

      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr className='border-b border-slate-200 bg-slate-50/80'>
                <th className='px-6 py-5 font-black text-slate-700 uppercase tracking-wider text-[11px]'>Mahasiswa / NIM</th>
                <th className='px-6 py-5 font-black text-slate-700 uppercase tracking-wider text-[11px]'>Program Studi</th>
                <th className='px-6 py-5 text-center font-black text-slate-700 uppercase tracking-wider text-[11px]'>Avg Kuis (50%)</th>
                <th className='px-6 py-5 text-center font-black text-slate-700 uppercase tracking-wider text-[11px]'>Avg PCES (50%)</th>
                <th className='px-6 py-5 text-center font-black text-slate-700 uppercase tracking-wider text-[11px] bg-blue-50/30'>Nilai Akhir</th>
                <th className='px-6 py-5 text-center font-black text-slate-700 uppercase tracking-wider text-[11px]'>Status Kelulusan</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className='h-48 text-center'>
                    <div className='flex flex-col items-center justify-center text-slate-500'>
                      <div className='p-4 bg-slate-50 rounded-full mb-3'>
                        <GraduationCap className='size-10 text-slate-200' />
                      </div>
                      <p className='text-base font-bold text-slate-400'>Tidak ada data kelulusan yang sesuai.</p>
                      <p className='text-xs text-slate-300 mt-1 uppercase font-black'>Gunakan filter pencarian untuk hasil lain</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredData.map((row) => (
                  <tr key={row.studentId} className='group transition-all hover:bg-blue-50/20'>
                    <td className='px-6 py-5'>
                      <div className='flex items-center gap-4'>
                        <div className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-black text-slate-500 text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors'>
                          {row.studentName.charAt(0)}
                        </div>
                        <div>
                          <div className='font-bold text-slate-900 group-hover:text-blue-700 transition-colors'>{row.studentName}</div>
                          <div className='text-xs font-black text-slate-400 mt-0.5 tracking-wider'>{row.studentNim}</div>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-5'>
                      <span className='inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-[10px] font-black text-slate-600 uppercase group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors'>
                        {getProdiLabel(row.prodi)}
                      </span>
                    </td>
                    <td className='px-6 py-5 text-center font-bold text-slate-700'>
                      {row.avgQuizScore.toFixed(2)}
                    </td>
                    <td className='px-6 py-5 text-center font-bold text-slate-700'>
                      {row.avgPcesScore.toFixed(2)}
                    </td>
                    <td className='px-6 py-5 text-center bg-blue-50/10 group-hover:bg-blue-50/40 transition-colors'>
                      <span className='text-lg font-black text-blue-600'>
                        {row.finalPraKlinikScore.toFixed(2)}
                      </span>
                    </td>
                    <td className='px-6 py-5'>
                      <div className='flex items-center justify-center'>
                        <span className='inline-flex items-center gap-1.5 rounded-xl bg-green-500 px-4 py-2 text-[10px] font-black text-white shadow-lg shadow-green-100 uppercase tracking-tight'>
                          <CheckCircle2 className='size-3.5 stroke-3' />
                          Lulus Pra-Klinik
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
