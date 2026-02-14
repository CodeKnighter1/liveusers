import React from 'react';
import { flexRender, type Row } from '@tanstack/react-table';
import type { User } from '@/types/users';

interface VirtualRowProps {
  row: Row<User>;
  style: React.CSSProperties;
  measureElement: (node: Element | null) => void;
  onClick?: (user: User) => void;
}

export const VirtualRow = React.memo<VirtualRowProps>(({ 
  row, 
  style, 
  measureElement,
  onClick 
}) => {
  return (
    <div
      ref={(node) => measureElement(node)}
      onClick={() => onClick?.(row.original)}
      style={style}
      className={`
        absolute left-0 top-0 w-full flex items-center border-b border-gray-100 
        transition-all duration-150 ease-in-out
        ${onClick ? 'cursor-pointer hover:bg-blue-50/40 hover:shadow-[inset_0_1px_0_0_rgba(59,130,246,0.05)]' : 'cursor-default'}
      `}
    >
      {row.getVisibleCells().map((cell) => (
        <div
          key={cell.id}
          style={{ 
            width: cell.column.getSize(),
            flex: '1 0 auto' // Katta ekranlarda ustunlarni yoyish uchun eng muhim qism
          }}
          className="px-6 py-4 overflow-x-hidden truncate text-sm text-gray-600"
        >
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </div>
      ))}
    </div>
  );
}, (prevProps, nextProps) => {
  // Faqatgina kerakli o'zgarishlar bo'lganda qayta render qilish (Optimallash)
  return (
    prevProps.row.id === nextProps.row.id &&
    prevProps.style.transform === nextProps.style.transform &&
    prevProps.style.height === nextProps.style.height
  );
});

VirtualRow.displayName = 'VirtualRow';