import React from 'react';
import { Search, X } from 'lucide-react';
import Button from './Button';

const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search...',
  onClear,
  className = ''
}) => {
  return (
    <form onSubmit={onSubmit} className={`flex items-center space-x-2 w-full ${className}`}>
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="h-4 w-4" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="block w-full pl-10 pr-9 py-2 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-2xs"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <Button type="submit" variant="secondary" size="md">
        Search
      </Button>
    </form>
  );
};

export default SearchBar;
