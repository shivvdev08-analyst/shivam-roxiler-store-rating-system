import React from 'react';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = ''
}) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700 border-slate-200',
    admin: 'bg-amber-50 text-amber-800 border-amber-200 font-bold',
    user: 'bg-emerald-50 text-emerald-800 border-emerald-200 font-bold',
    owner: 'bg-purple-50 text-purple-800 border-purple-200 font-bold',
    primary: 'bg-blue-50 text-blue-800 border-blue-200 font-semibold',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold',
    warning: 'bg-amber-50 text-amber-800 border-amber-200 font-semibold',
    danger: 'bg-red-50 text-red-800 border-red-200 font-semibold'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm'
  };

  const style = variants[variant] || variants.default;
  const sizeStyle = sizes[size] || sizes.md;

  return (
    <span
      className={`inline-flex items-center rounded-full border uppercase tracking-wider ${style} ${sizeStyle} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
