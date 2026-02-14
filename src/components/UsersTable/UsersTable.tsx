import React, { useMemo, useCallback, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table';
import { type User } from '@/types/users';
import { TableHeader } from './TableHeader';
import { VirtualizedBody } from './VirtualizedBody';
import { SearchInput } from './SearchInput';
import { FiltersPanel, type FilterState } from './FiltersPanel';
import { EmptyState } from '@/components/states/EmptyState';
import { UserModal } from '@/components/UserModal/UserModal';
import { useDebouncedSearch } from '@/hooks/useDebouncedSearch';
import { memoizedExpensiveCompute } from '@/utils/expensiveCompute';

// --- Yordamchi Badge komponentlari (Dizayn barqarorligi uchun) ---

const StatusBadge: React.FC<{ status: User['status'] }> = ({ status }) => {
  const styles = {
    active: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    inactive: 'bg-rose-50 text-rose-700 border-rose-100',
    pending: 'bg-amber-50 text-amber-700 border-amber-100',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${styles[status]}`}>
      {status}
    </span>
  );
};

const RiskBadge: React.FC<{ risk: 'low' | 'medium' | 'high' }> = ({ risk }) => {
  const styles = {
    low: 'bg-sky-50 text-sky-700',
    medium: 'bg-orange-50 text-orange-700',
    high: 'bg-red-50 text-red-700',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[11px] font-medium uppercase ${styles[risk]}`}>
      {risk}
    </span>
  );
};

interface UsersTableProps {
  data: User[];
}

export const UsersTable: React.FC<UsersTableProps> = ({ data }) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const { searchTerm, debouncedValue, setSearchTerm } = useDebouncedSearch('', 400);
  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    country: '',
    department: '',
  });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Filterlar uchun noyob qiymatlarni olish
  const { availableCountries, availableDepartments } = useMemo(() => {
    const countries = new Set<string>();
    const departments = new Set<string>();
    data.forEach((user) => {
      countries.add(user.country);
      departments.add(user.department);
    });
    return {
      availableCountries: Array.from(countries).sort().slice(0, 20),
      availableDepartments: Array.from(departments).sort(),
    };
  }, [data]);

  // Ma'lumotlarni filtrlash (Search + Dropdowns)
  const filteredData = useMemo(() => {
    return data.filter((user) => {
      const matchesSearch = !debouncedValue ||
        [user.firstName, user.lastName, user.email, user.jobTitle]
          .some(field => field.toLowerCase().includes(debouncedValue.toLowerCase()));

      const matchesStatus = filters.status === 'all' || user.status === filters.status;
      const matchesCountry = !filters.country || user.country === filters.country;
      const matchesDept = !filters.department || user.department === filters.department;

      return matchesSearch && matchesStatus && matchesCountry && matchesDept;
    });
  }, [data, debouncedValue, filters]);

  const columns = useMemo<ColumnDef<User>[]>(() => [
    {
      accessorKey: 'firstName',
      header: 'First Name',
      size: 150, // Kattaroq o'lcham
      cell: (info) => <span className="font-semibold text-gray-900">{info.getValue() as string}</span>,
    },
    {
      accessorKey: 'lastName',
      header: 'Last Name',
      size: 150,
      cell: (info) => <span className="text-gray-700">{info.getValue() as string}</span>,
    },
    {
      accessorKey: 'email',
      header: 'Email Address',
      size: 250, // Email uchun kengroq joy
      cell: (info) => <span className="text-gray-500 italic">{info.getValue() as string}</span>,
    },
    {
      accessorKey: 'jobTitle',
      header: 'Role / Position',
      size: 200,
      cell: (info) => <span className="text-gray-700 font-medium">{info.getValue() as string}</span>,
    },
    {
      accessorKey: 'department',
      header: 'Department',
      size: 150,
      cell: (info) => (
        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
          {info.getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      size: 120,
      cell: (info) => <StatusBadge status={info.getValue() as User['status']} />,
    },
    {
      id: 'performance',
      header: 'Performance',
      size: 180,
      cell: (info) => {
        const metrics = memoizedExpensiveCompute(info.row.original);
        return (
          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 bg-gray-200 h-1.5 rounded-full overflow-hidden min-w-[60px]">
              <div
                className="bg-blue-500 h-full transition-all duration-500"
                style={{ width: `${metrics.activityScore}%` }}
              />
            </div>
            <span className="text-sm font-bold text-gray-700">{metrics.activityScore}%</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'country',
      header: 'Location',
      size: 200,
      cell: (info) => (
        <div className="text-sm">
          <span className="text-gray-900 block font-medium">{info.row.original.city}</span>
          <span className="text-gray-400 text-xs">{info.getValue() as string}</span>
        </div>
      ),
    },
  ], []);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ status: 'all', country: '', department: '' });
  }, [setSearchTerm]);

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* Header Bo'limi */}
      <div className="px-8 py-6 bg-gray-50/50 border-b border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Users Directory</h1>
            <p className="text-sm text-gray-500 mt-1">
              Managing <span className="font-semibold text-blue-600">{filteredData.length}</span> active profiles
            </p>
          </div>
          <div className="flex gap-2">
            {/* Bu yerda qo'shimcha "Export" yoki "Add User" tugmalari bo'lishi mumkin */}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="w-full lg:w-96">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search users by name, role or email..."
            />
          </div>
          <FiltersPanel
            filters={filters}
            onFiltersChange={setFilters}
            availableCountries={availableCountries}
            availableDepartments={availableDepartments}
          />
        </div>
      </div>

      {/* Jadval Bo'limi */}
      <div className="flex-1 relative overflow-hidden flex flex-col mx-8 my-4 border border-gray-200 rounded-2xl shadow-sm bg-white">
        {filteredData.length === 0 ? (
          <EmptyState
            searchTerm={debouncedValue}
            hasFilters={filters.status !== 'all' || !!filters.country}
            onClearSearch={() => setSearchTerm('')}
            onClearFilters={handleClearFilters}
          />
        ) : (
          <div className="flex-1 w-full flex flex-col border border-gray-200 rounded-2xl shadow-sm bg-white overflow-x-hidden">
            <TableHeader headerGroups={table.getHeaderGroups()} />
            <VirtualizedBody
              rows={table.getRowModel().rows}
              containerHeight={700}
              onRowClick={setSelectedUser}
            />
          </div>
        )}
      </div>

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
};