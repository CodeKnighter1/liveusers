import React from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchInput: React.FC<SearchInputProps> = React.memo(({
  value,
  onChange,
  placeholder = 'Search users...'
}) => {
  return (
    <div className="flex-1 max-w-100 relative group">
      <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-cyan-400 rounded-xl blur opacity-20 group-focus-within:opacity-40 transition duration-300"></div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="relative w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-200 rounded-xl 
                  outline-none transition-all duration-200 ease-in-out placeholder:text-gray-400 hover:border-gray-300
                  focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white shadow-sm"
      />

      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <svg className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  );
});

SearchInput.displayName = 'SearchInput';