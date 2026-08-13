import React from 'react';
import Badge from './Badge';

const PageHeader = ({
  icon: Icon = null,
  badgeText = null,
  badgeVariant = 'primary',
  title,
  subtitle,
  children
}) => {
  return (
    <div className="md:flex md:items-center md:justify-between mb-8">
      <div className="space-y-1">
        {badgeText && (
          <Badge variant={badgeVariant} size="sm">
            {badgeText}
          </Badge>
        )}
        <div className="flex items-center space-x-2.5">
          {Icon && (
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Icon className="h-6 w-6" />
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h1>
        </div>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {children && (
        <div className="mt-4 md:mt-0 flex items-center space-x-3">
          {children}
        </div>
      )}
    </div>
  );
};

export default PageHeader;
