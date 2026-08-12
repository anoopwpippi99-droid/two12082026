import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2, ArrowRight, Building } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import { Exam } from '../types';
import { ExamStatusBadge } from './ExamStatusBadge';

interface SearchBarProps {
  initialValue?: string;
  onSearchSubmit?: (query: string) => void;
  placeholder?: string;
  showPopularChips?: boolean;
  autoFocus?: boolean;
}

const POPULAR_SEARCHES = ['SSC CGL', 'RRB NTPC', 'IBPS PO', 'UPSC CSE', 'TNPSC Group 4', 'SSC CHSL'];

export const SearchBar: React.FC<SearchBarProps> = ({
  initialValue = '',
  onSearchSubmit,
  placeholder = 'Search exams (e.g., SSC CGL, RRB NTPC, IBPS PO, UPSC)...',
  showPopularChips = true,
  autoFocus = false,
}) => {
  const [query, setQuery] = useState(initialValue);
  const [results, setResults] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 250);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Keyboard shortcut '/' to focus search bar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fetch quick suggestions
  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const fetchSuggestions = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/search/exams?q=${encodeURIComponent(debouncedQuery)}&limit=6`);
        setResults(res.data.data);
        setIsOpen(true);
      } catch (err) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, [debouncedQuery]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if (onSearchSubmit) {
      onSearchSubmit(query);
    } else {
      navigate(`/exams?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSelectExam = (slugOrId: string | number) => {
    setIsOpen(false);
    navigate(`/exams/${slugOrId}`);
  };

  const handleChipClick = (term: string) => {
    setQuery(term);
    if (onSearchSubmit) {
      onSearchSubmit(term);
    } else {
      navigate(`/exams?q=${encodeURIComponent(term)}`);
    }
  };

  return (
    <div ref={searchRef} className="w-full relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 h-5 w-5 text-slate-400 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              if (results.length > 0) setIsOpen(true);
            }}
            placeholder={placeholder}
            autoFocus={autoFocus}
            className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-12 pr-20 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-sm transition-all focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10"
          />

          <div className="absolute right-3 flex items-center gap-1.5">
            {loading && <Loader2 className="h-4 w-4 animate-spin text-brand-500" />}
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setResults([]);
                  setIsOpen(false);
                  onSearchSubmit?.('');
                }}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <kbd className="hidden sm:inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 border border-slate-200 shadow-sm">
              /
            </kbd>
          </div>
        </div>
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && (debouncedQuery.length >= 2 || results.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-fade-in">
          {results.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Matching Examinations
              </div>
              {results.map((exam) => (
                <button
                  key={exam.id}
                  onClick={() => handleSelectExam(exam.slug || exam.id)}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-3 border-b border-slate-50 last:border-0 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 truncate">
                        {exam.short_name}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {exam.category?.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5 truncate">
                      <Building className="w-3 h-3 text-slate-400" />
                      <span>{exam.organization}</span>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <ExamStatusBadge status={exam.status} label={exam.status_label} color={exam.status_color} size="sm" />
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              ))}

              <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>Press <strong className="text-slate-800">Enter</strong> to view all results</span>
                <button
                  onClick={handleSubmit}
                  className="font-semibold text-brand-600 hover:text-brand-700"
                >
                  View all results →
                </button>
              </div>
            </div>
          ) : (
            !loading && (
              <div className="p-6 text-center text-sm text-slate-500">
                No competitive examinations found matching "<strong className="text-slate-700">{query}</strong>".
              </div>
            )
          )}
        </div>
      )}

      {/* Popular Search Chips */}
      {showPopularChips && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 font-medium mr-1">Popular:</span>
          {POPULAR_SEARCHES.map((chip) => (
            <button
              key={chip}
              onClick={() => handleChipClick(chip)}
              className="rounded-lg bg-white/80 border border-slate-200/80 px-2.5 py-1 font-medium text-slate-700 shadow-sm transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
            >
              {chip}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
