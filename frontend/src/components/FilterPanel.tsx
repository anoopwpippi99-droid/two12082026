import React from 'react';
import { Category } from '../types';
import { Filter, RotateCcw, Calendar, Tag, CheckCircle2 } from 'lucide-react';

interface FilterPanelProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  selectedStatus: string;
  onSelectStatus: (status: string) => void;
  selectedDateFilter: string;
  onSelectDateFilter: (dateFilter: string) => void;
  sortBy: string;
  onSelectSortBy: (sortBy: string) => void;
  sortOrder: string;
  onToggleSortOrder: () => void;
  onResetFilters: () => void;
  isFiltered: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedStatus,
  onSelectStatus,
  selectedDateFilter,
  onSelectDateFilter,
  sortBy,
  onSelectSortBy,
  sortOrder,
  onToggleSortOrder,
  onResetFilters,
  isFiltered,
}) => {
  const statusOptions = [
    { label: 'All Statuses', value: '' },
    { label: '🟢 Applications Open', value: 'APPLICATION_OPEN' },
    { label: '🔴 Closing Soon', value: 'APPLICATION_CLOSING_SOON' },
    { label: '🟡 Upcoming / Not Started', value: 'UPCOMING' },
    { label: '🟣 Exam Date Announced', value: 'EXAM_DATE_ANNOUNCED' },
  ];

  const dateOptions = [
    { label: 'Anytime', value: '' },
    { label: 'This Month', value: 'this_month' },
    { label: 'Next 3 Months', value: 'next_3_months' },
    { label: 'Later in 2026/2027', value: 'later' },
  ];

  const sortOptions = [
    { label: 'Exam Date', value: 'exam_date' },
    { label: 'Application Deadline', value: 'application_deadline' },
    { label: 'Recently Updated', value: 'updated' },
    { label: 'Exam Name', value: 'name' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>Filters & Sort</span>
        </div>
        {isFiltered && (
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Categories Filter */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
          <Tag className="w-3.5 h-3.5 text-slate-400" />
          Category
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onSelectCategory('')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              selectedCategory === ''
                ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1 ${
                selectedCategory === cat.slug
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{cat.name}</span>
              {cat.exam_count !== undefined && cat.exam_count > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedCategory === cat.slug
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {cat.exam_count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Application Status Filter */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
          Application Status
        </label>
        <div className="space-y-1">
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSelectStatus(opt.value)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                selectedStatus === opt.value
                  ? 'bg-brand-50 text-brand-700 font-bold border border-brand-200'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{opt.label}</span>
              {selectedStatus === opt.value && <div className="h-1.5 w-1.5 rounded-full bg-brand-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* Date Filter */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          Exam Timeframe
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {dateOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSelectDateFilter(opt.value)}
              className={`p-2 rounded-xl text-xs font-medium border text-center transition-all ${
                selectedDateFilter === opt.value
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sorting Control */}
      <div className="pt-2 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Sort Results By
        </label>
        <div className="grid grid-cols-1 gap-1.5">
          <select
            value={sortBy}
            onChange={(e) => onSelectSortBy(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            onClick={onToggleSortOrder}
            className="w-full mt-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Order: {sortOrder === 'asc' ? '▲ Ascending (Nearest first)' : '▼ Descending (Furthest first)'}
          </button>
        </div>
      </div>
    </div>
  );
};
