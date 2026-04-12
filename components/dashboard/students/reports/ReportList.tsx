'use client';

import {
  FileText,
  ExternalLink,
  Plus,
  Info,
  AlertCircle,
  CheckCircle2,
  Clock,
  MessageSquare,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useReports } from '@/hooks/students/useReports';
import { cn } from '@/lib/utils/utils';
import { ReportType } from '@/services/students/report.service';

interface ReportListProps {
  token: string;
}

export default function ReportList({ token }: ReportListProps) {
  const {
    reports,
    activeGroup,
    isLoading,
    isSubmitting,
    isDialogOpen,
    setIsDialogOpen,
    reportType,
    setReportType,
    gdriveUrl,
    setGdriveUrl,
    handleSubmit,
    openSubmitDialog,
    openEditDialog,
  } = useReports(token);

  const statusColors = {
    PENDING: 'bg-amber-100 text-amber-700 border-amber-200',
    ACCEPTED: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    REJECTED: 'bg-red-100 text-red-700 border-red-200',
  };

  const statusIcons = {
    PENDING: <Clock className='size-4' />,
    ACCEPTED: <CheckCircle2 className='size-4' />,
    REJECTED: <AlertCircle className='size-4' />,
  };

  return (
    <div className='flex flex-col gap-8'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div className='flex flex-col gap-1'>
          <h2 className='text-2xl font-black text-slate-900'>Laporan Stase</h2>
          <p className='text-sm text-slate-500'>
            Kumpulkan logbook dan laporan individu untuk dievaluasi oleh dosen.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openSubmitDialog}
              className='bg-brand-primary hover:bg-brand-primary/90 rounded-xl text-white shadow-lg shadow-blue-100'
            >
              <Plus className='mr-2 size-4' /> Submit Laporan
            </Button>
          </DialogTrigger>
          <DialogContent className='rounded-2xl sm:max-w-[425px]'>
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Submit Laporan Baru</DialogTitle>
                <DialogDescription>
                  Masukkan link Google Drive laporan Anda. Pastikan akses file sudah diset ke
                  &apos;Anyone with the link&apos;.
                </DialogDescription>
              </DialogHeader>
              <div className='grid gap-6 py-6'>
                <div className='grid gap-2'>
                  <Label htmlFor='type' className='font-bold'>
                    Jenis Laporan
                  </Label>
                  <Select value={reportType} onValueChange={(v) => setReportType(v as ReportType)}>
                    <SelectTrigger id='type' className='rounded-xl border-slate-200'>
                      <SelectValue placeholder='Pilih jenis laporan' />
                    </SelectTrigger>
                    <SelectContent className='rounded-xl'>
                      <SelectItem value='LOGBOOK'>Logbook Harian</SelectItem>
                      <SelectItem value='LAPORAN_INDIVIDU'>Laporan Individu</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='url' className='font-bold'>
                    Link Google Drive
                  </Label>
                  <Input
                    id='url'
                    placeholder='https://drive.google.com/...'
                    className='rounded-xl border-slate-200'
                    value={gdriveUrl}
                    onChange={(e) => setGdriveUrl(e.target.value)}
                    required
                  />
                  <p className='text-[11px] text-slate-400'>
                    Contoh: https://drive.google.com/file/d/...
                  </p>
                </div>
                <div className='rounded-xl border border-blue-100 bg-blue-50 p-4'>
                  <div className='flex gap-3'>
                    <Info className='size-4 shrink-0 text-blue-600' />
                    <p className='text-xs leading-relaxed font-medium text-blue-700'>
                      Laporan yang sudah berstatus <strong>ACCEPTED</strong> tidak dapat diubah
                      kembali.
                    </p>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  type='submit'
                  disabled={isSubmitting}
                  className='bg-brand-primary h-11 w-full rounded-xl font-bold text-white'
                >
                  {isSubmitting ? (
                    <Loader2 className='mr-2 size-4 animate-spin' />
                  ) : (
                    'Kirim Laporan'
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className='flex h-64 items-center justify-center'>
          <Loader2 className='size-8 animate-spin text-slate-300' />
        </div>
      ) : reports.length === 0 ? (
        <div className='flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 py-20 text-center'>
          <div className='mb-4 rounded-full bg-slate-50 p-6'>
            <FileText className='size-12 text-slate-300' />
          </div>
          <h3 className='text-lg font-bold text-slate-900'>Belum Ada Laporan</h3>
          <p className='mt-1 max-w-sm px-4 text-slate-500'>
            Anda belum mengunggah laporan stase apapun. Silakan klik tombol di atas untuk memulai
            pengumpulan.
          </p>
        </div>
      ) : (
        <div className='grid gap-6 md:grid-cols-2'>
          {reports.map((report) => (
            <Card
              key={report.id}
              className='overflow-hidden border-none shadow-md transition-all hover:shadow-lg'
            >
              <CardHeader className='pb-4'>
                <div className='flex items-center justify-between'>
                  <div
                    className={cn(
                      'flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-black tracking-wider uppercase',
                      statusColors[report.status],
                    )}
                  >
                    {statusIcons[report.status]}
                    {report.status}
                  </div>
                  <p className='text-[11px] font-medium text-slate-400'>
                    Update: {new Date(report.updatedAt).toLocaleDateString('id-ID')}
                  </p>
                </div>
                <CardTitle className='mt-4 flex items-center gap-3 text-xl'>
                  <div className='rounded-lg bg-slate-100 p-2'>
                    <FileText className='size-5 text-slate-600' />
                  </div>
                  {report.type === 'LOGBOOK' ? 'Logbook Harian' : 'Laporan Individu'}
                </CardTitle>
                <CardDescription>Untuk stase: {activeGroup?.staseName || '---'}</CardDescription>
              </CardHeader>
              <CardContent className='pt-0'>
                <div className='flex flex-col gap-4'>
                  {/* Rejection Note */}
                  {report.status === 'REJECTED' && report.notes && (
                    <div className='flex gap-3 rounded-xl border border-red-100 bg-red-50 p-4'>
                      <MessageSquare className='size-5 shrink-0 text-red-600' />
                      <div className='flex flex-col gap-1'>
                        <span className='text-[11px] font-black text-red-700 uppercase'>
                          Catatan Revisi:
                        </span>
                        <p className='text-sm font-medium text-red-800'>{report.notes}</p>
                      </div>
                    </div>
                  )}

                  <div className='flex items-center gap-2'>
                    <Button
                      variant='outline'
                      className='h-11 flex-1 rounded-xl border-slate-200 font-bold'
                      asChild
                    >
                      <a href={report.gdriveUrl} target='_blank' rel='noopener noreferrer'>
                        Lihat File <ExternalLink className='ml-2 size-4' />
                      </a>
                    </Button>
                    {report.status !== 'ACCEPTED' && (
                      <Button
                        variant='ghost'
                        className='hover:text-brand-primary rounded-xl px-3 text-slate-400'
                        onClick={() => openEditDialog(report)}
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
