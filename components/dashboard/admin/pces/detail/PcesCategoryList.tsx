'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Trash2, 
  Layers, 
  Minus,
  Loader2
} from 'lucide-react';
import { PcesCategory } from '@/types/pces';
import { usePcesDetail } from '@/hooks/admin/pces/usePcesDetail';
import AddCategoryDialog from './AddCategoryDialog';
import AddIndicatorDialog from './AddIndicatorDialog';
import EditCategoryDialog from './EditCategoryDialog';
import EditIndicatorDialog from './EditIndicatorDialog';

interface PcesCategoryListProps {
  templateId: string;
  categories: PcesCategory[];
}

export default function PcesCategoryList({ templateId, categories }: PcesCategoryListProps) {
  const { 
    categoryForm, 
    indicatorForm, 
    isPending, 
    onAddCategory, 
    onUpdateCategory,
    onDeleteCategory,
    onAddIndicator,
    onUpdateIndicator,
    onDeleteIndicator
  } = usePcesDetail(templateId);

  return (
    <div className='flex flex-col gap-8'>
      {/* Header with Add Category Action */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <Layers className='size-6 stroke-[2.5] text-blue-600' />
          <h3 className='text-xl font-bold text-slate-900'>Struktur Bidang & Indikator</h3>
        </div>
        <AddCategoryDialog form={categoryForm} onSubmit={onAddCategory} isPending={isPending} />
      </div>

      {categories.length === 0 ? (
        <Card className='flex h-48 flex-col items-center justify-center border-dashed bg-slate-50/50 text-slate-500'>
          <Layers className='mb-2 size-10 opacity-20' />
          <p className='text-sm font-medium'>Belum ada kategori bidang penilaian.</p>
          <p className='text-xs'>Klik &quot;Tambah Kategori&quot; untuk memulai.</p>
        </Card>
      ) : (
        <div className='flex flex-col gap-6'>
          {categories.map((category) => (
            <div key={category.id} className='group flex flex-col gap-4'>
              {/* Category Header */}
              <div className='flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-colors group-hover:border-blue-200 group-hover:bg-blue-50/10'>
                <div className='flex items-center gap-4'>
                  <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-hover:bg-blue-100 group-hover:text-blue-600'>
                    <Layers className='size-5' />
                  </div>
                  <div>
                    <h4 className='text-base font-black tracking-tight text-slate-900 uppercase'>
                      {category.name}
                    </h4>
                    {category.description && (
                      <p className='text-xs font-medium text-slate-500'>{category.description}</p>
                    )}
                  </div>
                </div>
                <div className='flex items-center gap-3'>
                  <AddIndicatorDialog
                    form={indicatorForm}
                    onSubmit={onAddIndicator(category.id)}
                    isPending={isPending}
                    categoryName={category.name}
                  />
                  <div className='h-4 w-px bg-slate-200' />
                  
                  <EditCategoryDialog 
                    form={categoryForm}
                    onSubmit={onUpdateCategory(category.id)}
                    isPending={isPending}
                    category={category}
                  />

                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => {
                      if (window.confirm(`Hapus kategori "${category.name}" beserta seluruh indikatornya?`)) {
                        onDeleteCategory(category.id);
                      }
                    }}
                    className='size-8 cursor-pointer rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500'
                  >
                    <Trash2 className='size-4' />
                  </Button>
                </div>
              </div>

              {/* Indicators Nested List */}
              <div className='ml-6 flex flex-col gap-2 border-l-2 border-slate-100 pl-6'>
                {category.indicators.length === 0 ? (
                  <div className='py-2 text-xs font-bold text-slate-400 uppercase italic'>
                    Belum ada indikator tindakan
                  </div>
                ) : (
                  category.indicators.map((indicator, idx) => (
                    <div
                      key={indicator.id}
                      className='group/indicator flex items-start justify-between rounded-lg border border-slate-100 bg-white p-3 pr-2 shadow-xs transition-all hover:translate-x-1 hover:border-slate-200 hover:shadow-sm'
                    >
                      <div className='flex items-start gap-3'>
                        <div className='mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-black text-slate-500'>
                          {idx + 1}
                        </div>
                        <p className='text-sm leading-relaxed font-medium text-slate-700'>
                          {indicator.description}
                        </p>
                      </div>
                      <div className='flex items-center gap-1 opacity-0 group-hover/indicator:opacity-100 transition-opacity'>
                        <EditIndicatorDialog
                          form={indicatorForm}
                          onSubmit={onUpdateIndicator(indicator.id)}
                          isPending={isPending}
                          indicator={indicator}
                          categoryName={category.name}
                        />
                        <button 
                          onClick={() => {
                            if (window.confirm('Hapus indikator ini?')) {
                              onDeleteIndicator(indicator.id);
                            }
                          }}
                          disabled={isPending}
                          className='size-7 cursor-pointer text-slate-300 hover:text-red-500 transition-colors disabled:opacity-50'
                        >
                          {isPending ? <Loader2 className='size-4 animate-spin' /> : <Minus className='size-4' />}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
