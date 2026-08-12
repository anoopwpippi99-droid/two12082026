import React from 'react';

export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 animate-pulse"
        >
          <div className="flex justify-between items-center">
            <div className="h-5 w-20 bg-slate-200 rounded-md" />
            <div className="h-7 w-7 bg-slate-200 rounded-xl" />
          </div>

          <div className="space-y-2">
            <div className="h-6 w-3/4 bg-slate-200 rounded-md" />
            <div className="h-4 w-1/2 bg-slate-100 rounded-md" />
          </div>

          <div className="h-6 w-1/3 bg-slate-200 rounded-full" />

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="h-4 w-full bg-slate-100 rounded-md" />
            <div className="h-4 w-2/3 bg-slate-100 rounded-md" />
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between">
            <div className="h-4 w-1/4 bg-slate-100 rounded-md" />
            <div className="h-4 w-1/4 bg-slate-200 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const EmptyState: React.FC<{
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}> = ({
  title = 'No examinations found',
  description = 'Try adjusting your search query or reset your active filters to see all upcoming exams.',
  actionText = 'Reset all filters',
  onAction,
}) => {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm max-w-lg mx-auto my-8">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-4">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 mb-6">{description}</p>

      {onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-all hover:shadow"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
