import React, { useState } from 'react';
import { Syllabus, SyllabusTopic } from '../types';
import { ChevronDown, ChevronUp, BookOpen, CheckSquare } from 'lucide-react';

interface SubjectCardProps {
  syllabus: Syllabus;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ syllabus }) => {
  const [isOpen, setIsOpen] = useState(true);

  // Normalize topics
  const topicList: SyllabusTopic[] = Array.isArray(syllabus.topics)
    ? syllabus.topics.map((t) =>
        typeof t === 'string' ? { name: t, subtopics: [] } : t
      )
    : [];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm transition-all hover:border-brand-300 hover:shadow-md">
      {/* Subject Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 text-left flex items-start justify-between gap-4 bg-slate-50/50 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 border border-brand-100 shrink-0">
            <BookOpen className="h-5 w-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-base font-bold text-slate-900">
                {syllabus.subject_name}
              </h4>
              {syllabus.tier && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-medium">
                  {syllabus.tier}
                </span>
              )}
            </div>

            {syllabus.description && (
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {syllabus.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {syllabus.weightage_percent && (
            <div className="text-right">
              <span className="text-xs font-bold text-brand-600">
                {syllabus.weightage_percent}% Weightage
              </span>
              {syllabus.total_questions && (
                <span className="text-[11px] text-slate-400 block">
                  {syllabus.total_questions} Qs ({syllabus.total_marks || 0} Marks)
                </span>
              )}
            </div>
          )}

          <div className="p-1 rounded-lg bg-white border border-slate-200 text-slate-500">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </div>
      </button>

      {/* Weightage Progress Bar */}
      {syllabus.weightage_percent && (
        <div className="w-full bg-slate-100 h-1.5">
          <div
            className="bg-brand-500 h-1.5 transition-all duration-500"
            style={{ width: `${syllabus.weightage_percent}%` }}
          />
        </div>
      )}

      {/* Topics Content Body */}
      {isOpen && (
        <div className="p-5 border-t border-slate-100 space-y-4">
          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Key Topics to Master
          </h5>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topicList.map((topic, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-slate-200 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-brand-500 shrink-0" />
                  <span className="font-semibold text-sm text-slate-800">
                    {topic.name}
                  </span>
                  {topic.weightage && (
                    <span className="ml-auto text-[11px] text-slate-400 font-medium">
                      {topic.weightage}
                    </span>
                  )}
                </div>

                {topic.subtopics && topic.subtopics.length > 0 && (
                  <ul className="mt-2 pl-6 space-y-1 text-xs text-slate-600 list-disc">
                    {topic.subtopics.map((sub, sIdx) => (
                      <li key={sIdx}>{sub}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
