import React from 'react';

interface ExamStatusBadgeProps {
  status: string;
  label?: string;
  color?: string;
  isUrgent?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const ExamStatusBadge: React.FC<ExamStatusBadgeProps> = ({
  status,
  label,
  color,
  isUrgent,
  size = 'md',
}) => {
  const getBadgeStyle = () => {
    switch (color || status) {
      case 'green':
      case 'APPLICATION_OPEN':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20';
      case 'yellow':
      case 'UPCOMING':
      case 'APPLICATION_NOT_STARTED':
        return 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20';
      case 'orange':
        return 'bg-orange-50 text-orange-700 border-orange-200 ring-orange-500/20';
      case 'red':
      case 'APPLICATION_CLOSING_SOON':
        return 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20';
      case 'indigo':
      case 'EXAM_DATE_ANNOUNCED':
      case 'RESULT_AVAILABLE':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-500/20';
      case 'gray':
      case 'EXAM_COMPLETED':
        return 'bg-slate-100 text-slate-600 border-slate-200 ring-slate-500/20';
      case 'slate':
      case 'APPLICATION_CLOSED':
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200 ring-slate-500/20';
    }
  };

  const getDotStyle = () => {
    switch (color || status) {
      case 'green':
      case 'APPLICATION_OPEN':
        return 'bg-emerald-500';
      case 'yellow':
      case 'UPCOMING':
      case 'APPLICATION_NOT_STARTED':
        return 'bg-amber-500';
      case 'orange':
        return 'bg-orange-500';
      case 'red':
      case 'APPLICATION_CLOSING_SOON':
        return 'bg-rose-500';
      case 'indigo':
      case 'EXAM_DATE_ANNOUNCED':
      case 'RESULT_AVAILABLE':
        return 'bg-indigo-500';
      default:
        return 'bg-slate-400';
    }
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs font-medium px-2.5 py-1',
    lg: 'text-sm font-semibold px-3 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border shadow-sm ring-1 ring-inset ${sizeClasses[size]} ${getBadgeStyle()}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${getDotStyle()} ${
          isUrgent ? 'animate-ping' : ''
        }`}
      />
      <span>{label || status.replace(/_/g, ' ')}</span>
    </span>
  );
};
