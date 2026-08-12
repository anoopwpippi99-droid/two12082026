import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { Exam, Category, PaginationMeta } from '../types';
import { SearchBar } from '../components/SearchBar';
import { ExamCard } from '../components/ExamCard';
import { FilterPanel } from '../components/FilterPanel';
import { LoadingSkeleton, EmptyState } from '../components/LoadingSkeleton';
import { Filter, SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const Exams: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State from query parameters
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const statusParam = searchParams.get('status') || '';
  const dateParam = searchParams.get('date_filter') || '';
  const sortByParam = searchParams.get('sort_by') || 'exam_date';
  const sortOrderParam = searchParams.get('sort_order') || 'asc';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  const [exams, setExams] = useState<Exam[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    page_size: 12,
    total: 0,
    total_pages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Fetch categories once
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data.data);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch exams on search / filter change
  useEffect(() => {
    const fetchExams = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (queryParam) params.append('q', queryParam);
        if (categoryParam) params.append('category_slug', categoryParam);
        if (statusParam) params.append('status', statusParam);
        if (dateParam) params.append('date_filter', dateParam);
        if (sortByParam) params.append('sort_by', sortByParam);
        if (sortOrderParam) params.append('sort_order', sortOrderParam);
        params.append('page', pageParam.toString());
        params.append('page_size', '12');

        const res = await api.get(`/exams?${params.toString()}`);
        setExams(res.data.data);
        setPagination(res.data.pagination);
      } catch (err) {
        console.error('Failed to fetch exams', err);
        setExams([]);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, [queryParam, categoryParam, statusParam, dateParam, sortByParam, sortOrderParam, pageParam]);

  // Update query params helper
  const updateFilter = (updates: Record<string, string | number>) => {
    const nextParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === undefined || value === null) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value.toString());
      }
    });

    // Reset page to 1 when changing filters other than page
    if (!('page' in updates)) {
      nextParams.delete('page');
    }

    setSearchParams(nextParams);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const isFiltered = Boolean(queryParam || categoryParam || statusParam || dateParam || sortByParam !== 'exam_date' || sortOrderParam !== 'asc');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Competitive Examinations
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse and filter all upcoming government recruitments, eligibility tests, and deadlines.
          </p>
        </div>

        {/* Mobile Filter Trigger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white font-semibold text-sm text-slate-700 shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-600" />
            <span>Filters & Sort {isFiltered && '•'}</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filter Panel */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <FilterPanel
            categories={categories}
            selectedCategory={categoryParam}
            onSelectCategory={(slug) => updateFilter({ category: slug })}
            selectedStatus={statusParam}
            onSelectStatus={(status) => updateFilter({ status })}
            selectedDateFilter={dateParam}
            onSelectDateFilter={(date_filter) => updateFilter({ date_filter })}
            sortBy={sortByParam}
            onSelectSortBy={(sort_by) => updateFilter({ sort_by })}
            sortOrder={sortOrderParam}
            onToggleSortOrder={() => updateFilter({ sort_order: sortOrderParam === 'asc' ? 'desc' : 'asc' })}
            onResetFilters={handleResetFilters}
            isFiltered={isFiltered}
          />
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Search Input */}
          <SearchBar
            initialValue={queryParam}
            onSearchSubmit={(q) => updateFilter({ q })}
            placeholder="Search by exam name, post, organization (e.g. CGL, NTPC, UPSC)..."
          />

          {/* Active Filter Tags */}
          {isFiltered && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-slate-400 font-medium">Active Filters:</span>

              {queryParam && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
                  Query: "{queryParam}"
                  <button onClick={() => updateFilter({ q: '' })}><X className="w-3 h-3 hover:text-brand-900" /></button>
                </span>
              )}

              {categoryParam && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
                  Category: {categoryParam.toUpperCase()}
                  <button onClick={() => updateFilter({ category: '' })}><X className="w-3 h-3 hover:text-brand-900" /></button>
                </span>
              )}

              {statusParam && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
                  Status: {statusParam.replace(/_/g, ' ')}
                  <button onClick={() => updateFilter({ status: '' })}><X className="w-3 h-3 hover:text-brand-900" /></button>
                </span>
              )}

              {dateParam && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
                  Timeframe: {dateParam.replace(/_/g, ' ')}
                  <button onClick={() => updateFilter({ date_filter: '' })}><X className="w-3 h-3 hover:text-brand-900" /></button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs font-semibold text-rose-600 hover:underline ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results Count */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium pt-1">
            <span>
              Showing <strong className="text-slate-800 font-bold">{exams.length}</strong> of{' '}
              <strong className="text-slate-800 font-bold">{pagination.total}</strong> competitive examinations
            </span>
            <span>Page {pagination.page} of {pagination.total_pages}</span>
          </div>

          {/* Results Grid */}
          {loading ? (
            <LoadingSkeleton count={6} />
          ) : exams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
              {exams.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </div>
          ) : (
            <EmptyState onAction={handleResetFilters} />
          )}

          {/* Pagination Controls */}
          {pagination.total_pages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8 border-t border-slate-200/80">
              <button
                disabled={pagination.page <= 1}
                onClick={() => updateFilter({ page: pagination.page - 1 })}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none shadow-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: pagination.total_pages }).map((_, i) => {
                  const pNum = i + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => updateFilter({ page: pNum })}
                      className={`h-9 w-9 rounded-xl text-xs font-bold transition-all ${
                        pagination.page === pNum
                          ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>

              <button
                disabled={pagination.page >= pagination.total_pages}
                onClick={() => updateFilter({ page: pagination.page + 1 })}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none shadow-sm transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-sm lg:hidden animate-fade-in">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-lg text-slate-900">Filters & Sorting</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterPanel
              categories={categories}
              selectedCategory={categoryParam}
              onSelectCategory={(slug) => {
                updateFilter({ category: slug });
                setMobileFilterOpen(false);
              }}
              selectedStatus={statusParam}
              onSelectStatus={(status) => {
                updateFilter({ status });
                setMobileFilterOpen(false);
              }}
              selectedDateFilter={dateParam}
              onSelectDateFilter={(date_filter) => {
                updateFilter({ date_filter });
                setMobileFilterOpen(false);
              }}
              sortBy={sortByParam}
              onSelectSortBy={(sort_by) => updateFilter({ sort_by })}
              sortOrder={sortOrderParam}
              onToggleSortOrder={() => updateFilter({ sort_order: sortOrderParam === 'asc' ? 'desc' : 'asc' })}
              onResetFilters={() => {
                handleResetFilters();
                setMobileFilterOpen(false);
              }}
              isFiltered={isFiltered}
            />

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-3 rounded-2xl bg-brand-600 text-white font-bold text-sm shadow"
            >
              Apply Filters & View Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
