'use client';

import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { BookMarked, Search, Pencil, Trash2, ListChecks, RotateCcw, History } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StaseAssessmentTemplate } from '@/types/stase';
import EditTemplateDialog from './EditTemplateDialog';
import DeleteTemplateDialog from './DeleteTemplateDialog';
import ManageAspectsDialog from './manage-aspects/ManageAspectsDialog';
import RestoreTemplateDialog from './RestoreTemplateDialog';
import { useRouter, usePathname } from 'next/navigation';

interface StaseTemplateTableProps {
  initialData: {
    data: StaseAssessmentTemplate[];
    meta: {
      totalItems: number;
      totalPages: number;
    };
  };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function StaseTemplateTable({ initialData, searchParams }: StaseTemplateTableProps) {
  const initialSearch = typeof searchParams.search === 'string' ? searchParams.search : '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [selectedTemplate, setSelectedTemplate] = useState<StaseAssessmentTemplate | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isRestoreOpen, setIsRestoreOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const isDeletedView = searchParams.deleted === 'true';

  // Destructure from initialData
  const { data: templates } = initialData;

  useEffect(() => {
    if (debouncedSearch !== initialSearch) {
      const params = new URLSearchParams(window.location.search);
      if (debouncedSearch) {
        params.set('search', debouncedSearch);
      } else {
        params.delete('search');
      }

      // Reset page to 1 when search changes
      params.delete('page');

      router.push(`${pathname}?${params.toString()}`);
    }
  }, [debouncedSearch, initialSearch, pathname, router]);

  const handleAction = (
    template: StaseAssessmentTemplate,
    action: 'edit' | 'delete' | 'manage' | 'restore',
  ) => {
    setSelectedTemplate(template);
    if (action === 'edit') setIsEditOpen(true);
    if (action === 'delete') setIsDeleteOpen(true);
    if (action === 'manage') setIsManageOpen(true);
    if (action === 'restore') setIsRestoreOpen(true);
  };

  const toggleView = (deleted: boolean) => {
    const params = new URLSearchParams(window.location.search);
    if (deleted) {
      params.set('deleted', 'true');
    } else {
      params.delete('deleted');
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div className='relative max-w-sm flex-1'>
          <Search className='absolute top-3 left-3 size-5 text-slate-400' />
          <Input
            placeholder='Cari Template...'
            className='h-11 border-slate-200 bg-white pl-10 focus:ring-blue-600'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className='flex items-center gap-2 self-start rounded-2xl bg-slate-100 p-1.5'>
          <Button
            variant='ghost'
            size='sm'
            onClick={() => toggleView(false)}
            className={`h-9 rounded-xl px-6 font-bold uppercase italic transition-all ${!isDeletedView ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            <BookMarked className='mr-2 size-4' />
            Aktif
          </Button>
          <Button
            variant='ghost'
            size='sm'
            onClick={() => toggleView(true)}
            className={`h-9 rounded-xl px-6 font-bold uppercase italic transition-all ${isDeletedView ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500'}`}
          >
            <History className='mr-2 size-4' />
            Terhapus
          </Button>
        </div>
      </div>

      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs'>
        <Table className='border-collapse text-left text-sm text-slate-600'>
          <TableHeader className='bg-slate-50/50'>
            <TableRow className='hover:bg-transparent'>
              <TableHead className='px-6 py-4 text-[15px] font-bold text-slate-700'>No</TableHead>
              <TableHead className='px-6 py-4 text-[15px] font-bold text-slate-700'>
                Nama Template
              </TableHead>
              <TableHead className='px-6 py-4 text-[15px] font-bold text-slate-700'>
                Mata Kuliah
              </TableHead>
              <TableHead className='px-6 py-4 text-center text-[15px] font-bold text-slate-700'>
                Bobot (%)
              </TableHead>
              <TableHead className='px-6 py-4 text-center text-[15px] font-bold text-slate-700'>
                Aspek
              </TableHead>
              <TableHead className='w-32 px-6 py-4 text-center text-[15px] font-bold text-slate-700'>
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className='h-40 text-center'>
                  <div className='flex flex-col items-center justify-center text-slate-400'>
                    <BookMarked className='mb-2 size-10 opacity-20' />
                    <p className='font-bold'>Tidak ada template ditemukan</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              templates.map((template, index) => (
                <TableRow
                  key={template.id}
                  className='group transition-colors hover:bg-slate-50/80'
                >
                  <TableCell className='px-6 py-4 font-medium text-slate-500'>
                    {index + 1}
                  </TableCell>
                  <TableCell className='px-6 py-4'>
                    <div className='flex items-center gap-3'>
                      <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
                        <BookMarked className='size-5' />
                      </div>
                      <div className='flex flex-col'>
                        <span className='font-bold text-slate-900'>{template.name}</span>
                        <span className='text-[11px] font-medium text-slate-400 uppercase'>
                          ID: {template.id.slice(0, 8)}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className='px-6 py-4'>
                    <span className='font-bold text-slate-600'>
                      {template.courseOffering?.course.name || 'N/A'}
                    </span>
                  </TableCell>
                  <TableCell className='px-6 py-4 text-center'>
                    <div className='mx-auto flex w-16 items-center justify-center rounded-lg bg-blue-50 py-1.5 text-xs font-black text-blue-600'>
                      {template.weight}%
                    </div>
                  </TableCell>
                  <TableCell className='px-6 py-4 text-center'>
                    <div className='mx-auto flex w-12 items-center justify-center rounded-lg bg-slate-100 py-1 text-xs font-bold text-slate-500'>
                      {template.aspects?.length || 0}
                    </div>
                  </TableCell>
                  <TableCell className='px-6 py-4 text-center'>
                    <div className='flex items-center justify-center gap-2'>
                      {isDeletedView ? (
                        <Button
                          variant='ghost'
                          size='icon'
                          className='cursor-pointer rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                          title='Pulihkan Template'
                          onClick={() => handleAction(template, 'restore')}
                        >
                          <RotateCcw className='size-5' />
                        </Button>
                      ) : (
                        <>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='cursor-pointer rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                            title='Kelola Aspek & Nilai'
                            onClick={() => handleAction(template, 'manage')}
                          >
                            <ListChecks className='size-5' />
                          </Button>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='cursor-pointer rounded-lg bg-amber-100 text-amber-600 hover:bg-amber-50 hover:text-amber-700'
                            title='Edit Konfigurasi'
                            onClick={() => handleAction(template, 'edit')}
                          >
                            <Pencil className='size-5' />
                          </Button>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='cursor-pointer rounded-lg bg-red-100 text-red-600 hover:bg-red-50 hover:text-red-700'
                            title='Hapus Template'
                            onClick={() => handleAction(template, 'delete')}
                          >
                            <Trash2 className='size-5' />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Dialogs */}
      {selectedTemplate && (
        <>
          <EditTemplateDialog
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
            template={selectedTemplate}
            onSuccess={() => router.refresh()}
          />
          <DeleteTemplateDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            id={selectedTemplate.id}
            name={selectedTemplate.name}
            onSuccess={() => router.refresh()}
          />
          <RestoreTemplateDialog
            open={isRestoreOpen}
            onOpenChange={setIsRestoreOpen}
            id={selectedTemplate.id}
            name={selectedTemplate.name}
            onSuccess={() => router.refresh()}
          />
          <ManageAspectsDialog
            open={isManageOpen}
            onOpenChange={setIsManageOpen}
            template={selectedTemplate}
            onSuccess={() => router.refresh()}
          />
        </>
      )}
    </div>
  );
}
