import { cookies } from 'next/headers';
import { requireStudent } from '@/lib/dal/auth';
import AttendancePage from '@/components/dashboard/students/attendance/AttendancePage';

export const metadata = {
  title: 'Presensi Harian | SIMPATIC Student',
  description: 'Submit daily clinical attendance via geolocation.',
};

export default async function Page() {
  await requireStudent();

  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || '';

  return <AttendancePage token={token} />;
}
