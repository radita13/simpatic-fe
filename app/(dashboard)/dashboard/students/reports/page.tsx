import { cookies } from 'next/headers';
import { requireStudent } from '@/lib/dal/auth';
import ReportList from '@/components/dashboard/students/reports/ReportList';

export const metadata = {
  title: 'Laporan Stase | SIMPATIC Student',
  description: 'Manage and track clinical reports of students.',
};

export default async function Page() {
  await requireStudent();
  
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || '';

  return <ReportList token={token} />;
}
