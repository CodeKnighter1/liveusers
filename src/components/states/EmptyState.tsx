import React from 'react';

// --- Empty State Komponenti ---

interface EmptyStateProps {
  searchTerm?: string;
  hasFilters?: boolean;
  onClearSearch?: () => void;
  onClearFilters?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  searchTerm,
  hasFilters,
  onClearSearch,
  onClearFilters,
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-100 p-8 text-center animate-in fade-in zoom-in duration-500">
      <div className="relative mb-6">
        {/* Dekorativ fon doirasi */}
        <div className="absolute inset-0 bg-gray-100 rounded-full scale-150 blur-2xl opacity-50"></div>
        
        <div className="relative w-20 h-20 bg-white border border-gray-100 rounded-3xl shadow-sm flex items-center justify-center">
          <svg
            className="w-10 h-10 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-2">No users found</h2>
      
      <p className="text-sm text-gray-500 max-w-[280px] mb-8 leading-relaxed">
        {searchTerm
          ? <>No results match <span className="font-semibold text-gray-900">"{searchTerm}"</span>. Try adjusting your keywords.</>
          : 'Your user directory is currently empty or no users match the selected filters.'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {searchTerm && onClearSearch && (
          <button
            onClick={onClearSearch}
            className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95 shadow-sm"
          >
            Clear Search
          </button>
        )}
        {hasFilters && onClearFilters && (
          <button
            onClick={onClearFilters}
            className="px-5 py-2.5 text-sm font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition-all active:scale-95"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};

// --- Error State Komponenti ---

interface ErrorStateProps {
  error: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-100 w-full p-8 text-center">
      <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
        <svg
          className="w-8 h-8 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
      <p className="text-sm text-gray-500 max-w-[320px] mb-8 leading-relaxed">
        {error || "An unexpected error occurred while fetching user data. Please check your connection."}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="group relative inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-gray-200"
        >
          <svg 
            className="w-4 h-4 transition-transform group-hover:rotate-180 duration-500" 
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Try Again
        </button>
      )}
    </div>
  );
};