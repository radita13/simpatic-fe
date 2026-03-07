import { requireLecturer } from '@/lib/dal/auth';

export default async function DashboardDosen() {
  await requireLecturer();
  
  return (
    <div>
      <h1>Ini adalah halaman Dosen Dashboard</h1>
    </div>
  );
}
