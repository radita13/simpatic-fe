import AdminDashboardLayout from '@/components/layouts/admin/AdminDashboardLayout';

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Manage academic and clinical data for the platform.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminDashboardLayout>{children}</AdminDashboardLayout>;
}
