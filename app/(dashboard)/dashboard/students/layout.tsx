import StudentDashboardLayout from '@/components/layouts/students/StudentDashboardLayout';

export const metadata = {
  title: 'Student Dashboard | SIMPATIC',
  description: 'Clinical academic system for students.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <StudentDashboardLayout>{children}</StudentDashboardLayout>;
}
