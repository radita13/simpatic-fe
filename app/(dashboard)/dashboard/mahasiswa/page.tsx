import { requireStudent } from '@/lib/dal/auth';

export default async function DashboardMahasiswa() {
  await requireStudent();
  
  return (
    <div>
      <h1>Ini adalah halaman Mahasiswa Dashboard</h1>
    </div>
  );
}
