import React, { useEffect } from 'react';
import { useUserStore } from '../store/userStore';
import { DashboardLayout } from '../components/DashboardLayout';
import { UsersTable } from '@/components/UsersTable/UsersTable';
import { ErrorState } from '@/components/states/EmptyState';
import { LoadingState } from '@/components/states/LoadingState';

export const Dashboard: React.FC = React.memo(() => {
  const users = useUserStore((state) => state.users);
  const loading = useUserStore((state) => state.loading);
  const error = useUserStore((state) => state.error);
  const fetchUsers = useUserStore((state) => state.fetchUsers);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) {
    return <LoadingState message="Loading 10,000 users..." />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={fetchUsers} />;
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <UsersTable data={users} />
      </div>
    </DashboardLayout>
  );
});

Dashboard.displayName = 'Dashboard';