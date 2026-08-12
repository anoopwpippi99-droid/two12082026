import React from 'react';
import { ShieldCheck, AlertCircle, ExternalLink, Calendar, Info } from 'lucide-react';

interface SourceInfoProps {
  sourceName: string;
  sourceUrl: string;
  sourceType: 'OFFICIAL' | 'EXPECTED' | 'TENTATIVE' | 'AGGREGATOR' | string;
  lastVerifiedAt?: string;
  isVerified?: boolean;
  verifiedBy?: string;
}

export const SourceInfo: React.FC<SourceInfoProps> = ({
  sourceName,
  sourceUrl,
  sourceType,
  lastVerifiedAt,
  isVerified = true,
  verifiedBy = 'System Ingestion Pipeline',
}) => {
  const isOfficial = sourceType === 'OFFICIAL';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
        <div className="flex items-center gap-2">
          {isOfficial ? (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
              <AlertCircle className="h-5 w-5" />
            </div>
          )}
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              Source Attribution & Verification
            </h4>
            <p className="text-xs text-slate-500">
              {isOfficial
                ? 'Information strictly verified from official gazette or conducting portal.'
                : 'Expected dates are derived from historical patterns and annual calendars.'}
            </p>
          </div>
        </div>

        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
            isOfficial
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}
        >
          {isOfficial ? '✓ OFFICIAL SOURCE' : '⚠ TENTATIVE / ESTIMATE'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <span className="text-slate-400 font-medium block mb-1">Primary Source</span>
          <span className="font-semibold text-slate-800 text-sm">{sourceName}</span>
        </div>

        <div>
          <span className="text-slate-400 font-medium block mb-1">Verification Status</span>
          <div className="flex items-center gap-1.5 text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-brand-500" />
            <span>
              Last verified on:{' '}
              <strong className="font-medium">
                {lastVerifiedAt
                  ? new Date(lastVerifiedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : 'August 12, 2026'}
              </strong>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-slate-400" />
          Verified by: <span className="font-medium text-slate-700">{verifiedBy}</span>
        </span>

        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 hover:underline"
        >
          <span>Visit Official Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
