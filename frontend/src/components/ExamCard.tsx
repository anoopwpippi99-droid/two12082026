import React from 'react';
import { Link } from 'react-router-dom';
import { Exam } from '../types';
import { ExamStatusBadge } from './ExamStatusBadge';
import { BookmarkButton } from './BookmarkButton';
import { Calendar, Building, ArrowRight, Clock, AlertTriangle } from 'lucide-react';

interface ExamCardProps {
  exam: Exam;
  onBookmarkToggle?: (examId: number, isBookmarked: boolean) => void;
}

export const ExamCard: React.FC<ExamCardProps> = ({ exam, onBookmarkToggle }) => {
  // Format Application Deadline text & styling
  const renderDeadlineInfo = () => {
    if (exam.days_left_application !== null && exam.days_left_application !== undefined) {
      const days = exam.days_left_application;
      if (days < 0) {
        return (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Applications closed</span>
          </div>
        );
      }
      if (days <= 2) {
        return (
          <div className="flex items-center gap-1.5 text-xs text-rose-600 font-bold bg-rose-50 px-2 py-1 rounded-md border border-rose-200">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 animate-bounce" />
            <span>⚠ Apply now! Closes in {days === 1 ? '1 day' : `${days} days`}</span>
          </div>
        );
      }
      if (days <= 7) {
        return (
          <div className="flex items-center gap-1.5 text-xs text-orange-700 font-semibold bg-orange-50 px-2 py-1 rounded-md border border-orange-200">
            <Clock className="w-3.5 h-3.5 text-orange-600" />
            <span>Apply by: Closes in {days} days</span>
          </div>
        );
      }
      return (
        <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
          <Clock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Apply by: {exam.application_end_date ? new Date(exam.application_end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Open'} ({days}d left)</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl">
      {/* Top Header */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
              {exam.category?.name || 'Exam'}
            </span>
            {exam.total_vacancies && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                {exam.total_vacancies}
              </span>
            )}
          </div>
          <BookmarkButton
            examId={exam.id}
            initialBookmarked={exam.is_bookmarked}
            onToggle={(isBk) => onBookmarkToggle?.(exam.id, isBk)}
          />
        </div>

        {/* Exam Title & Conducting Organization */}
        <Link to={`/exams/${exam.slug || exam.id}`} className="block group-hover:text-brand-600">
          <h3 className="text-lg font-bold text-slate-900 leading-snug line-clamp-1 transition-colors">
            {exam.short_name}
          </h3>
          <p className="text-xs text-slate-500 font-medium line-clamp-1 mt-0.5">
            {exam.name}
          </p>
        </Link>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">{exam.organization}</span>
        </div>

        {/* Status Pill */}
        <div className="mt-3">
          <ExamStatusBadge
            status={exam.status}
            label={exam.status_label}
            color={exam.status_color}
            isUrgent={exam.is_urgent}
          />
        </div>
      </div>

      {/* Center Details: Dates */}
      <div className="my-4 pt-3 border-t border-slate-100 space-y-2">
        {renderDeadlineInfo()}

        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-slate-500 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brand-500" />
            Exam Date:
          </span>
          <span className="font-semibold text-slate-800">
            {exam.exam_date ? (
              new Date(exam.exam_date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })
            ) : exam.expected_exam_text ? (
              <span className="text-amber-700 italic">~ {exam.expected_exam_text}</span>
            ) : (
              'To be notified'
            )}
          </span>
        </div>

        {exam.days_left_exam !== null && exam.days_left_exam !== undefined && exam.days_left_exam > 0 && (
          <div className="text-right">
            <span className="text-[11px] font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-100">
              Exam in {exam.days_left_exam} days
            </span>
          </div>
        )}
      </div>

      {/* Bottom CTA Action */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">
          Source: {exam.source_type === 'OFFICIAL' ? '✓ Official' : 'Tentative'}
        </span>

        <Link
          to={`/exams/${exam.slug || exam.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 group-hover:translate-x-0.5 transition-transform"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
