import React from 'react';
import { flexRender, type HeaderGroup } from '@tanstack/react-table';
import { type User } from '@/types/users';

interface TableHeaderProps {
  headerGroups: HeaderGroup<User>[];
}

export const TableHeader: React.FC<TableHeaderProps> = ({ headerGroups }) => {
  return (
    <div className="sticky top-0 z-10 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      {headerGroups.map((headerGroup) => (
        <div
          key={headerGroup.id}
          className="flex w-full overflow-hidden"
        >
          {headerGroup.headers.map((header) => {
            const isSortable = header.column.getCanSort();
            const sortedState = header.column.getIsSorted();

            return (
              <div
                key={header.id}
                style={{ flex: `0 0 ${header.getSize()}px` }}
                className={`
                  relative px-4 py-4 text-xs font-bold uppercase tracking-wider text-gray-500
                  transition-all duration-200 select-none group
                  ${isSortable ? 'cursor-pointer hover:bg-gray-50/80 hover:text-gray-900' : 'cursor-default'}
                `}
                onClick={header.column.getToggleSortingHandler()}
              >
                {header.isPlaceholder ? null : (
                  <div className="flex items-center gap-2">
                    {/* Sarlavha matni */}
                    <span className="truncate">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </span>

                    {/* Saralash (Sorting) ikonkalari */}
                    {isSortable && (
                      <div className={`
                        flex flex-col items-center transition-opacity duration-200
                        ${sortedState ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}
                      `}>
                        {/* Tepaga qaragan o'q */}
                        <svg
                          className={`w-2.5 h-2.5 ${sortedState === 'asc' ? 'text-blue-600' : 'text-gray-400'}`}
                          fill="currentColor" viewBox="0 0 24 24"
                        >
                          <path d="M12 4l-8 8h16l-8-8z" />
                        </svg>
                        {/* Pastga qaragan o'q */}
                        <svg
                          className={`w-2.5 h-2.5 -mt-0.5 ${sortedState === 'desc' ? 'text-blue-600' : 'text-gray-400'}`}
                          fill="currentColor" viewBox="0 0 24 24"
                        >
                          <path d="M12 20l8-8H4l8 8z" />
                        </svg>
                      </div>
                    )}
                  </div>
                )}

                {/* Fokus effekti uchun pastki chiziq (Gradient) */}
                {sortedState && (
                  <div className="absolute bottom-0 left-0 h-0.5 w-full bg-linear-to-r from-blue-500 to-cyan-400" />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};