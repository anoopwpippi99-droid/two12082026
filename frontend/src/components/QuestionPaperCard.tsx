import React from 'react';
import { QuestionPaper } from '../types';
import { FileText, Download, ExternalLink, Globe } from 'lucide-react';

interface QuestionPaperCardProps {
  paper: QuestionPaper;
}

export const QuestionPaperCard: React.FC<QuestionPaperCardProps> = ({ paper }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:border-brand-300 hover:shadow-md transition-all">
      <div className="flex items-start gap-3.5">
        <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 shrink-0">
          <FileText className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">{paper.year}</span>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 line-clamp-1">
              {paper.paper_title}
            </h4>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {paper.paper_type || 'Official Paper'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-1">
            <span>Language: <strong className="text-slate-700 font-medium">{paper.language || 'English & Hindi'}</strong></span>
            {paper.shift_details && (
              <span>Shift: <strong className="text-slate-700 font-medium">{paper.shift_details}</strong></span>
            )}
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-400" />
              Source: {paper.source_name || 'Official Portal'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:self-center shrink-0">
        <a
          href={paper.file_url || paper.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors shadow-sm"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View</span>
        </a>

        <a
          href={paper.file_url || paper.source_url}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-xs font-semibold text-white transition-colors shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download</span>
        </a>
      </div>
    </div>
  );
};
