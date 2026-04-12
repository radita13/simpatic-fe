import { requireStudent, getCurrentUser } from '@/lib/dal/auth';
import DashboardWelcome from '@/components/dashboard/students/DashboardWelcome';
import DashboardStatCards from '@/components/dashboard/students/DashboardStatCards';
import PCEProgressCard from '@/components/dashboard/students/PCEProgressCard';
import DashboardQuickLinks from '@/components/dashboard/students/DashboardQuickLinks';

export const metadata = {
  title: 'Dashboard Mahasiswa | SIMPATIC Student',
  description: 'Manage your clinical practice, attendance, and academic reports.',
};

export default async function DashboardStudents() {
  await requireStudent();
  const user = await getCurrentUser();

  // Mock data for UI demonstration - will be replaced with real API data in Phase 4
  const studentStats = {
    currentStase: 'Pediatri (Ilmu Kesehatan Anak)',
    currentHospital: 'RSUD Dr. Soetomo',
    attendanceToday: false,
    pendingReports: 2,
    quizDeadlineCount: 1,
    pceProgress: 75,
  };

  return (
    <div className='flex flex-col gap-8'>
      {/* Welcome Header */}
      <DashboardWelcome userName={user?.profile?.name || 'Mahasiswa'} />

      {/* Quick Status Grid */}
      <DashboardStatCards stats={studentStats} />

      {/* Progress & Sidebar Section */}
      <div className='grid gap-8 lg:grid-cols-3'>
        <PCEProgressCard progress={studentStats.pceProgress} />
        <DashboardQuickLinks />
      </div>
    </div>
  );
}
