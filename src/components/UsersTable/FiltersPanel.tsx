import React, { useMemo } from 'react';
import { type User } from '@/types/users';

export interface FilterState {
  status: User['status'] | 'all';
  country: string;
  department: string;
}

interface FiltersPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableCountries: string[];
  availableDepartments: string[];
}

export const FiltersPanel: React.FC<FiltersPanelProps> = React.memo(({
  filters,
  onFiltersChange,
  availableCountries,
  availableDepartments,
}) => {
  // Filtrlarni yangilash uchun universal funksiya
  const updateFilter = (key: keyof FilterState, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = useMemo(() => 
    filters.status !== 'all' || filters.country !== '' || filters.department !== '',
    [filters]
  );

  const clearFilters = () => {
    onFiltersChange({ status: 'all', country: '', department: '' });
  };

  return (
    <div className="flex flex-wrap items-end gap-4 p-1">
      <FilterSelect
        label="Status"
        value={filters.status}
        onChange={(val) => updateFilter('status', val)}
        options={[
          { value: 'all', label: 'All Statuses' },
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
          { value: 'pending', label: 'Pending' },
        ]}
      />

      <FilterSelect
        label="Country"
        value={filters.country}
        onChange={(val) => updateFilter('country', val)}
        options={[
          { value: '', label: 'All Countries' },
          ...availableCountries.map(c => ({ value: c, label: c })),
        ]}
      />

      <FilterSelect
        label="Department"
        value={filters.department}
        onChange={(val) => updateFilter('department', val)}
        options={[
          { value: '', label: 'All Departments' },
          ...availableDepartments.map(d => ({ value: d, label: d })),
        ]}
      />

      {/* Clear Button - Smooth animation bilan */}
      <div className={`transition-all duration-300 ease-in-out ${hasActiveFilters ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none'}`}>
        <button
          onClick={clearFilters}
          className="px-4 py-2.5 text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 border border-red-100 rounded-xl transition-colors duration-200 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Clear
        </button>
      </div>
    </div>
  );
});

FiltersPanel.displayName = 'FiltersPanel';

// --- Yordamchi Komponent ---

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (value: any) => void;
  options: { value: string; label: string }[];
}

const FilterSelect: React.FC<FilterSelectProps> = ({ label, value, onChange, options }) => {
  return (
    <div className="flex flex-col gap-1.5 min-w-40">
      <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 ml-1">
        {label}
      </label>
      <div className="relative group">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-gray-50/50 border border-gray-200 text-gray-700 text-sm rounded-xl px-4 py-2.5 
                    outline-none transition-all duration-200 cursor-pointer hover:bg-white hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 focus:bg-white"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        {/* Custom Arrow Icon */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400 group-hover:text-blue-500 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};