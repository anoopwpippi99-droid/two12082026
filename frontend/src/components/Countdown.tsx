import React from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface CountdownProps {
  targetDate?: string | null;
  label?: string;
  variant?: 'full' | 'compact' | 'deadline';
  expectedText?: string | null;
  isExpected?: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({
  targetDate,
  label = 'Exam starts in',
  variant = 'full',
  expectedText,
  isExpected = false,
}) => {
  const { days, hours, minutes, seconds, isPast, isUrgent, totalSeconds } = useCountdown(targetDate);

  if (!targetDate && expectedText) {
    return (
      <div className="flex items-center gap-2 p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-amber-900 text-sm">
        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
        <div>
          <span className="font-medium text-xs text-amber-700 block uppercase tracking-wider">Tentative Schedule</span>
          <span className="font-semibold text-slate-800">{expectedText}</span>
        </div>
      </div>
    );
  }

  if (!targetDate) {
    return null;
  }

  if (isPast) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 text-sm font-medium">
        <CheckCircle className="w-4 h-4 text-slate-500" />
        <span>Event completed</span>
      </div>
    );
  }

  // Variant: Compact inline for cards
  if (variant === 'compact') {
    let colorClass = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (days < 2) colorClass = 'text-rose-700 bg-rose-50 border-rose-200 font-bold';
    else if (days < 7) colorClass = 'text-orange-700 bg-orange-50 border-orange-200 font-semibold';
    else if (days < 30) colorClass = 'text-amber-700 bg-amber-50 border-amber-200';

    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs ${colorClass}`}>
        <Clock className="w-3.5 h-3.5" />
        {days > 0 ? (
          <span>
            {days}d {hours}h left
          </span>
        ) : (
          <span>
            {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')} left
          </span>
        )}
      </span>
    );
  }

  // Variant: Deadline bar
  if (variant === 'deadline') {
    let badgeColor = 'bg-emerald-500 text-white';
    let alertText = `Application closes in ${days} days`;

    if (days < 2) {
      badgeColor = 'bg-rose-600 text-white animate-pulse';
      alertText = days === 1 ? '⚠ Application closes tomorrow!' : `⚠ Closes in ${hours}h ${minutes}m`;
    } else if (days < 7) {
      badgeColor = 'bg-orange-500 text-white';
      alertText = `Application closes in ${days} days`;
    } else if (days < 30) {
      badgeColor = 'bg-amber-500 text-slate-900';
    }

    return (
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 text-white shadow-lg">
        <div className="flex items-center gap-2">
          {days < 7 && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />}
          <span className="text-sm font-medium">{alertText}</span>
        </div>
        <div className="font-mono text-xs bg-slate-800 px-2 py-1 rounded border border-slate-700">
          {days}d {hours}h {minutes}m {seconds}s
        </div>
      </div>
    );
  }

  // Variant: Full Display (Hero or Exam Detail Page)
  const isUnder24Hours = totalSeconds < 86400;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-2xl text-white shadow-xl border border-indigo-900/50 relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs uppercase tracking-widest font-semibold text-indigo-300">
              {label}
            </span>
          </div>
          {isExpected && (
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Tentative Schedule
            </span>
          )}
        </div>

        {isUnder24Hours ? (
          <div className="text-center py-2">
            <div className="font-mono text-4xl sm:text-6xl font-extrabold tracking-wider text-rose-400 drop-shadow-md">
              {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <p className="text-xs text-rose-200 mt-2 font-medium">Exam starts in less than 24 hours!</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            {/* Days */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/10 shadow-inner">
              <span className="font-mono text-2xl sm:text-4xl font-extrabold text-white block">
                {String(days).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-indigo-200 uppercase tracking-wider mt-1 block">
                Days
              </span>
            </div>

            {/* Hours */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/10 shadow-inner">
              <span className="font-mono text-2xl sm:text-4xl font-extrabold text-white block">
                {String(hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-indigo-200 uppercase tracking-wider mt-1 block">
                Hours
              </span>
            </div>

            {/* Minutes */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/10 shadow-inner">
              <span className="font-mono text-2xl sm:text-4xl font-extrabold text-white block">
                {String(minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-indigo-200 uppercase tracking-wider mt-1 block">
                Minutes
              </span>
            </div>

            {/* Seconds */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/10 shadow-inner">
              <span className="font-mono text-2xl sm:text-4xl font-extrabold text-brand-300 block">
                {String(seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-indigo-200 uppercase tracking-wider mt-1 block">
                Seconds
              </span>
            </div>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-indigo-200">
          <span>Target Date: <strong className="text-white font-medium">{new Date(targetDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></span>
          <span className="text-slate-400">Timezone: IST (Local)</span>
        </div>
      </div>
    </div>
  );
};
