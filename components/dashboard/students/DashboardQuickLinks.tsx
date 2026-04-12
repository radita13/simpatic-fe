'use client';

import { ExternalLink, Clock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardQuickLinks() {
  return (
    <Card className='border-none shadow-md'>
      <CardHeader>
        <CardTitle className='text-md'>Link Cepat</CardTitle>
      </CardHeader>
      <CardContent className='flex flex-col gap-2'>
        <Button variant='outline' className='justify-between rounded-xl border-slate-200' asChild>
          <Link href='/dashboard/students/reports'>
            Upload Logbook <ExternalLink className='size-4' />
          </Link>
        </Button>
        <Button variant='outline' className='justify-between rounded-xl border-slate-200' asChild>
          <Link href='/dashboard/students/quizzes'>
            Cek Jadwal Quiz <Clock className='size-4' />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
