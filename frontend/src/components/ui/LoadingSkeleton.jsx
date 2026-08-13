import React from 'react';

export const CardSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200/80 p-6 animate-pulse space-y-4">
    <div className="flex items-center justify-between">
      <div className="h-4 bg-slate-200 rounded-md w-24"></div>
      <div className="h-8 w-8 bg-slate-200 rounded-xl"></div>
    </div>
    <div className="h-8 bg-slate-200 rounded-lg w-16"></div>
    <div className="h-3 bg-slate-100 rounded-md w-3/4 pt-2"></div>
  </div>
);

export const TableRowSkeleton = ({ columns = 5 }) => (
  <tr className="animate-pulse">
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="px-4 py-4">
        <div className="h-4 bg-slate-200/70 rounded-md w-full"></div>
      </td>
    ))}
  </tr>
);

export const StoreCardSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200/80 p-6 animate-pulse space-y-4">
    <div className="flex justify-between items-start">
      <div className="space-y-2 flex-1">
        <div className="h-5 bg-slate-200 rounded-md w-1/2"></div>
        <div className="h-3 bg-slate-100 rounded-md w-3/4"></div>
      </div>
      <div className="h-6 w-16 bg-slate-200 rounded-full"></div>
    </div>
    <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
      <div className="h-4 bg-slate-200 rounded-md w-24"></div>
      <div className="h-8 bg-slate-200 rounded-xl w-24"></div>
    </div>
  </div>
);

const LoadingSkeleton = ({ type = 'card', count = 3 }) => {
  if (type === 'table') {
    return (
      <tbody className="divide-y divide-slate-200 bg-white">
        {Array.from({ length: count }).map((_, i) => (
          <TableRowSkeleton key={i} />
        ))}
      </tbody>
    );
  }

  if (type === 'storeCard') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <StoreCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
