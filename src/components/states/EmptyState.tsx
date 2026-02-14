import React from 'react';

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
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100%',
      backgroundColor: '#fafafa'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '400px', padding: '2rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <svg
            style={{ width: '64px', height: '64px', margin: '0 auto', color: '#999' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#333', margin: '0 0 0.5rem' }}>
          No users found
        </h2>

        <p style={{ color: '#666', fontSize: '0.95rem', margin: '0 0 1.5rem' }}>
          {searchTerm
            ? `No results match "${searchTerm}"`
            : 'No users available in this view'}
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {searchTerm && onClearSearch && (
            <button
              onClick={onClearSearch}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#f0f0f0',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: 500,
                color: '#333',
              }}
            >
              Clear Search
            </button>
          )}
          {hasFilters && onClearFilters && (
            <button
              onClick={onClearFilters}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#f0f0f0',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: 500,
                color: '#333',
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface ErrorStateProps {
  error: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error, onRetry }) => {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      backgroundColor: '#fafafa'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '400px', padding: '2rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <svg
            style={{ width: '64px', height: '64px', margin: '0 auto', color: '#ef4444' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#333', margin: '0 0 0.5rem' }}>
          Something went wrong
        </h2>

        <p style={{ color: '#666', fontSize: '0.95rem', margin: '0 0 1.5rem' }}>
          {error}
        </p>

        {onRetry && (
          <button
            onClick={onRetry}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: 500,
            }}
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};