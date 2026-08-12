import React from 'react';
import { TimelineMilestone } from '../types';
import { Calendar, CheckCircle2, Clock, Bell, FileText, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DateTimelineProps {
  milestones: TimelineMilestone[];
  title?: string;
  subtitle?: string;
}

export const DateTimeline: React.FC<DateTimelineProps> = ({
  milestones,
  title = 'Upcoming Exam Milestones Timeline',
  subtitle = 'Chronological events across national and state competitive examinations',
}) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'NOTIFICATION':
        return <Bell className="w-4 h-4 text-blue-600" />;
      case 'APP_OPEN':
        return <FileText className="w-4 h-4 text-emerald-600" />;
      case 'APP_CLOSE':
        return <Clock className="w-4 h-4 text-rose-600" />;
      case 'EXAM_DATE':
        return <Calendar className="w-4 h-4 text-brand-600" />;
      case 'RESULT':
        return <Award className="w-4 h-4 text-indigo-600" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-slate-500" />;
    }
  };

  const getEventBg = (type: string) => {
    switch (type) {
      case 'NOTIFICATION':
        return 'bg-blue-100 border-blue-200';
      case 'APP_OPEN':
        return 'bg-emerald-100 border-emerald-200';
      case 'APP_CLOSE':
        return 'bg-rose-100 border-rose-200';
      case 'EXAM_DATE':
        return 'bg-brand-100 border-brand-200';
      case 'RESULT':
        return 'bg-indigo-100 border-indigo-200';
      default:
        return 'bg-slate-100 border-slate-200';
    }
  };

  if (!milestones || milestones.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {milestones.map((m) => {
          const dateObj = new Date(m.date);
          const monthStr = dateObj.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase();
          const dayStr = dateObj.getDate();

          return (
            <div key={m.id} className="relative group">
              {/* Dot Icon */}
              <div
                className={`absolute -left-[27px] top-0 flex h-7 w-7 items-center justify-center rounded-full border shadow-sm transition-transform group-hover:scale-110 ${getEventBg(
                  m.event_type
                )}`}
              >
                {getEventIcon(m.event_type)}
              </div>

              {/* Content Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-brand-200 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  {/* Calendar Pill */}
                  <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-white border border-slate-200 shadow-sm shrink-0">
                    <span className="text-[10px] font-bold text-brand-600 tracking-wider">
                      {monthStr}
                    </span>
                    <span className="text-xl font-extrabold text-slate-900 leading-none">
                      {dayStr}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/exams/${m.exam_id}`}
                        className="text-sm font-bold text-slate-900 hover:text-brand-600 transition-colors"
                      >
                        {m.exam_short_name}
                      </Link>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700 font-medium">
                        {m.category_name}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 font-medium mt-1">
                      {m.event_label}
                    </p>

                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {m.organization}
                    </span>
                  </div>
                </div>

                {/* Days remaining badge */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 text-right">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                      m.days_until <= 3
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : m.days_until <= 14
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    }`}
                  >
                    {m.days_until === 0
                      ? 'Today!'
                      : m.days_until === 1
                      ? 'In 1 day'
                      : `In ${m.days_until} days`}
                  </span>

                  <span className="text-[10px] text-slate-400">
                    {m.is_official ? '✓ Official Announcement' : '~ Expected'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
