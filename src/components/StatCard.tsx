import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  helper,
  className = '',
}) => {
  return (
    <div
      className={`rounded-2xl border border-[#e4ded3] bg-white p-4 dark:border-[#293b42] dark:bg-[#162226] ${className}`}
    >
      <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</p>
      <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 tabular-nums">
        {value}
      </p>
      {helper && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-snug">{helper}</p>
      )}
    </div>
  );
};
