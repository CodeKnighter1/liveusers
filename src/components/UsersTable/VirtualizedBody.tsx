import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { type Row } from '@tanstack/react-table';
import { type User } from '@/types/users';
import { VirtualRow } from './VirtualRow';

interface VirtualizedBodyProps {
  rows: Row<User>[];
  containerHeight: number;
  onRowClick?: (user: User) => void;
}

export const VirtualizedBody: React.FC<VirtualizedBodyProps> = ({ 
  rows, 
  containerHeight,
  onRowClick 
}) => {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 64, // Biroz kattaroq qilib belgilaymiz (minimalistik dizayn uchun)
    overscan: 10,
  });

  return (
    <div
      ref={parentRef}
      className="w-full overflow-auto scrollbar-hide bg-white"
      style={{ height: `${containerHeight}px` }}
    >
      <div
        className="w-full relative"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const row = rows[virtualRow.index];
          return (
            <VirtualRow
              key={row.id}
              row={row}
              style={{
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
              measureElement={virtualizer.measureElement}
              onClick={onRowClick}
            />
          );
        })}
      </div>
    </div>
  );
};