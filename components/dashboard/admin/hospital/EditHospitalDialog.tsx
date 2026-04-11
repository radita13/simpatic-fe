'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, MapPin, Navigation, Radius, Save } from 'lucide-react';
import { Hospital, UpdateHospitalData } from '@/types/hospital';
import { updateHospitalAction } from '@/app/actions/admin/hospital';
import { toast } from 'sonner';

interface EditHospitalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hospital: Hospital;
}

export default function EditHospitalDialog({
  open,
  onOpenChange,
  hospital,
}: EditHospitalDialogProps) {
  const [isPending, setIsPending] = useState(false);
  const [lat, setLat] = useState(hospital.latitude.toString());
  const [lng, setLng] = useState(hospital.longitude.toString());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    const data: UpdateHospitalData = {
      name: formData.get('name') as string,
      latitude: parseFloat(formData.get('latitude') as string),
      longitude: parseFloat(formData.get('longitude') as string),
      radius: parseFloat(formData.get('radius') as string) || 500,
    };

    try {
      const result = await updateHospitalAction(hospital.id, data);
      if (result.success) {
        toast.success('Berhasil!', {
          description: `Data rumah sakit ${data.name || hospital.name} telah diperbarui.`,
        });
        onOpenChange(false);
      } else {
        toast.error('Gagal!', {
          description: result.error || 'Terjadi kesalahan saat memperbarui data.',
        });
      }
    } catch (error: unknown) {
      toast.error('Gagal!', {
        description:
          error instanceof Error ? error.message : 'Terjadi kesalahan sistem. Silakan coba lagi.',
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <DialogHeader className='sticky top-0 z-10 flex flex-row items-center gap-3 border-b border-slate-100 bg-white p-6'>
          <div className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
            <Building2 className='size-5' />
          </div>
          <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
            Ubah Data Rumah Sakit
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className='flex flex-col gap-6 px-6 py-8'>
            <div className='space-y-3'>
              <Label
                htmlFor='name'
                className='text-xs font-black tracking-wider text-slate-700 uppercase'
              >
                Nama Lengkap Rumah Sakit <span className='text-red-500'>*</span>
              </Label>
              <div className='relative'>
                <Input
                  id='name'
                  name='name'
                  defaultValue={hospital.name}
                  className='h-12 border-slate-200 bg-slate-50/50 pl-10 font-bold focus-visible:ring-blue-600'
                  required
                />
                <Building2 className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400' />
              </div>
            </div>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <div className='space-y-3'>
                <Label
                  htmlFor='latitude'
                  className='text-xs font-black tracking-wider text-slate-700 uppercase'
                >
                  Latitude GPS <span className='text-red-500'>*</span>
                </Label>
                <div className='relative'>
                  <Input
                    id='latitude'
                    name='latitude'
                    type='number'
                    step='any'
                    defaultValue={hospital.latitude}
                    className='h-12 border-slate-200 bg-slate-50/50 pl-10 font-bold focus-visible:ring-blue-600'
                    required
                    onChange={(e) => setLat(e.target.value)}
                  />
                  <Navigation className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400' />
                </div>
              </div>

              <div className='space-y-3'>
                <Label
                  htmlFor='longitude'
                  className='text-xs font-black tracking-wider text-slate-700 uppercase'
                >
                  Longitude GPS <span className='text-red-500'>*</span>
                </Label>
                <div className='relative'>
                  <Input
                    id='longitude'
                    name='longitude'
                    type='number'
                    step='any'
                    defaultValue={hospital.longitude}
                    className='h-12 border-slate-200 bg-slate-50/50 pl-10 font-bold focus-visible:ring-blue-600'
                    required
                    onChange={(e) => setLng(e.target.value)}
                  />
                  <MapPin className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400' />
                </div>
              </div>
            </div>

            {/* Live Map Preview */}
            <div className='space-y-3'>
              <Label className='text-[10px] font-black tracking-wider text-blue-600 uppercase italic'>
                Pratinjau Lokasi (Otomatis)
              </Label>
              <div className='aspect-video w-full overflow-hidden rounded-xl border border-blue-100 bg-slate-50'>
                <iframe
                  title='Live Map Preview'
                  width='100%'
                  height='100%'
                  style={{ border: 0 }}
                  loading='lazy'
                  src={`https://maps.google.com/maps?q=${lat},${lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                />
              </div>
            </div>

            <div className='space-y-3'>
              <Label
                htmlFor='radius'
                className='text-xs font-black tracking-wider text-slate-700 uppercase'
              >
                Radius Presensi (Meter)
              </Label>
              <div className='relative'>
                <Input
                  id='radius'
                  name='radius'
                  type='number'
                  defaultValue={hospital.radius}
                  className='h-12 border-slate-200 bg-slate-50/50 pl-10 font-bold focus-visible:ring-blue-600'
                />
                <Radius className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400' />
              </div>
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                className='h-11 w-full cursor-pointer font-semibold sm:w-auto'
                disabled={isPending}
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              className='h-11 w-full cursor-pointer gap-2 rounded-lg bg-blue-600 px-8 font-bold text-white transition-all hover:bg-blue-700 sm:w-auto'
              disabled={isPending}
            >
              {isPending ? (
                'Menyimpan...'
              ) : (
                <>
                  <Save className='size-4' />
                  Simpan Perubahan
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
