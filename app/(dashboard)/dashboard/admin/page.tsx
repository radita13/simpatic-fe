import SummaryCards from '@/components/dashboard/admin/dashboard/SummaryCards';
import StaseDistribution from '@/components/dashboard/admin/dashboard/StaseDistribution';
import RecentActivity from '@/components/dashboard/admin/dashboard/RecentActivity';
import QuickActions from '@/components/dashboard/admin/dashboard/QuickActions';

export default function AdminDashboardPage() {
  return (
    <div className='mx-auto flex w-full flex-col gap-6'>
      {/* Summary Cards Row */}
      <div className='w-full'>
        <SummaryCards />
      </div>

      {/* Main Content Grid: Chart & Activity Timeline */}
      <div className='grid grid-cols-1 gap-6 xl:grid-cols-3'>
        {/* Left Col: Stase Distribution */}
        <div className='xl:col-span-2'>
          <StaseDistribution />
        </div>

        {/* Right Col: Recent Activity */}
        <div className='border-t border-l border-slate-100 pt-6 xl:col-span-1 xl:border-t-0 xl:border-l-0 xl:pt-0 xl:pl-0'>
          <RecentActivity />
        </div>
      </div>

      {/* Bottom Area: Quick Actions */}
      <div className='w-full'>
        <QuickActions />
      </div>
    </div>
  );
}
