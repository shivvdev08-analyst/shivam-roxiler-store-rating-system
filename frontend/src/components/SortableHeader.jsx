import React from 'react';
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

const SortableHeader = ({
  label,
  field,
  currentSortBy,
  currentSortOrder,
  onSort,
  className = ''
}) => {
  const isSorted = currentSortBy === field;

  const handleClick = () => {
    if (isSorted) {
      // Toggle sort order
      const newOrder = currentSortOrder === 'asc' ? 'desc' : 'asc';
      onSort(field, newOrder);
    } else {
      // Default to ascending when selecting new field
      onSort(field, 'asc');
    }
  };

  return (
    <th
      onClick={handleClick}
      className={`px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100/80 transition-colors select-none ${className}`}
    >
      <div className="flex items-center space-x-1.5">
        <span>{label}</span>
        <span className="text-slate-400">
          {isSorted ? (
            currentSortOrder === 'asc' ? (
              <ArrowUp className="h-3.5 w-3.5 text-blue-600 font-bold" />
            ) : (
              <ArrowDown className="h-3.5 w-3.5 text-blue-600 font-bold" />
            )
          ) : (
            <ArrowUpDown className="h-3 w-3 text-slate-300 opacity-60 hover:opacity-100" />
          )}
        </span>
      </div>
    </th>
  );
};

export default SortableHeader;
