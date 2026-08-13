import React from 'react';
import { ArrowUpDown } from 'lucide-react';

const SortControl = ({
  options = [],
  currentSortBy,
  currentSortOrder,
  onSortChange,
  className = ''
}) => {
  const selectedValue = `${currentSortBy}-${currentSortOrder}`;

  const handleChange = (e) => {
    const val = e.target.value;
    const [field, order] = val.split('-');
    onSortChange(field, order);
  };

  return (
    <div className={`flex items-center space-x-2 text-xs font-semibold text-slate-600 ${className}`}>
      <ArrowUpDown className="h-4 w-4 text-slate-400" />
      <span>Sort:</span>
      <select
        value={selectedValue}
        onChange={handleChange}
        className="border border-slate-300 rounded-xl px-3 py-2 text-xs bg-white text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs cursor-pointer"
      >
        {options.map((opt) => (
          <React.Fragment key={opt.field}>
            <option value={`${opt.field}-asc`}>{opt.label} (Ascending)</option>
            <option value={`${opt.field}-desc`}>{opt.label} (Descending)</option>
          </React.Fragment>
        ))}
      </select>
    </div>
  );
};

export default SortControl;
