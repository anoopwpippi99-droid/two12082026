import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Exam } from '../types';
import { ExamStatusBadge } from '../components/ExamStatusBadge';
import { Countdown } from '../components/Countdown';
import { BookmarkButton } from '../components/BookmarkButton';
import { SourceInfo } from '../components/SourceInfo';
import { SubjectCard } from '../components/SubjectCard';
import { QuestionPaperCard } from '../components/QuestionPaperCard';
import {
  Building,
  Calendar,
  Clock,
  ExternalLink,
  Download,
  FileText,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowLeft,
  GraduationCap,
  Users,
  Award,
  Layers,
  IndianRupee,
  Share2,
} from 'lucide-react';

export const ExamDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'syllabus' | 'papers' | 'sources'>('overview');
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const fetchExamDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/exams/${id}`);
        setExam(res.data.data);
      } catch (err) {
        console.error('Failed to load exam details', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchExamDetails();
    }
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-4 animate-pulse">
        <div className="h-8 w-1/3 bg-slate-200 rounded-xl mx-auto" />
        <div className="h-6 w-1/2 bg-slate-100 rounded-xl mx-auto" />
        <div className="h-48 bg-slate-100 rounded-3xl mt-8" />
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h2 className="text-xl font-bold text-slate-900">Examination not found</h2>
        <p className="text-sm text-slate-500 mt-2">The requested exam could not be located in our database.</p>
        <Link to="/exams" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to examinations</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <Link to="/exams" className="inline-flex items-center gap-1.5 hover:text-slate-900 font-semibold transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>All Examinations</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copySuccess ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Header Hero Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                {exam.category?.name || 'Competitive Exam'}
              </span>
              <ExamStatusBadge
                status={exam.status}
                label={exam.status_label}
                color={exam.status_color}
                isUrgent={exam.is_urgent}
                size="md"
              />
              {exam.total_vacancies && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {exam.total_vacancies}
                </span>
              )}
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {exam.short_name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-slate-600 mt-1">
                {exam.name}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <Building className="w-4 h-4 text-slate-400" />
                <span>{exam.organization}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-slate-400" />
                <span>{exam.exam_level} Level ({exam.exam_type})</span>
              </div>
            </div>

            {exam.description && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                {exam.description}
              </p>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <BookmarkButton
                examId={exam.id}
                initialBookmarked={exam.is_bookmarked}
                showLabel={true}
                size="lg"
              />
            </div>

            {exam.application_url && (
              <a
                href={exam.application_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/25 transition-all hover:scale-105"
              >
                <span>Apply on Official Website</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {exam.notification_url && (
              <a
                href={exam.notification_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Official Notification</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Live Countdown & Deadline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Full Exam Countdown Widget */}
        <div className="lg:col-span-2">
          <Countdown
            targetDate={exam.exam_date}
            label={`${exam.short_name} Begins in`}
            expectedText={exam.expected_exam_text}
            isExpected={exam.exam_date_status !== 'ANNOUNCED'}
            variant="full"
          />
        </div>

        {/* Application Window Info Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-2">
              Application Window
            </span>

            {exam.application_end_date ? (
              <Countdown
                targetDate={exam.application_end_date}
                variant="deadline"
              />
            ) : (
              <p className="text-xs text-slate-500">Application dates are yet to be notified.</p>
            )}

            <div className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Portal Opens:</span>
                <span className="font-semibold text-slate-800">
                  {exam.application_start_date ? new Date(exam.application_start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'To be announced'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Registration Deadline:</span>
                <span className="font-semibold text-slate-800">
                  {exam.application_end_date ? new Date(exam.application_end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'To be announced'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500">
            ⚠ Always verify eligibility criteria before submitting online payment on the official recruitment portal.
          </div>
        </div>
      </div>

      {/* Source Attribution Panel */}
      <SourceInfo
        sourceName={exam.source_name}
        sourceUrl={exam.source_url}
        sourceType={exam.source_type}
        lastVerifiedAt={exam.last_verified_at}
        isVerified={exam.is_verified}
        verifiedBy={exam.verified_by}
      />

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200">
        <nav className="flex space-x-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Overview & Dates</span>
          </button>

          <button
            onClick={() => setActiveTab('syllabus')}
            className={`pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'syllabus'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Syllabus & Topics ({exam.syllabi?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('papers')}
            className={`pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'papers'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Previous Year Papers ({exam.question_papers?.length || 0})</span>
          </button>
        </nav>
      </div>

      {/* Tab 1: Overview & Dates */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Important Dates Timeline Card */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-600" />
              <span>Important Examination Milestones</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Notification */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Official Notification
                </span>
                <span className="text-sm font-bold text-slate-900 mt-1 block">
                  {exam.notification_date ? new Date(exam.notification_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'To be released'}
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">✓ Released</span>
              </div>

              {/* App Starts */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Application Opens
                </span>
                <span className="text-sm font-bold text-slate-900 mt-1 block">
                  {exam.application_start_date ? new Date(exam.application_start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'To be announced'}
                </span>
                <span className="text-[10px] text-slate-500 font-medium mt-1 block">Online Submission</span>
              </div>

              {/* App Ends */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Application Deadline
                </span>
                <span className="text-sm font-bold text-rose-600 mt-1 block">
                  {exam.application_end_date ? new Date(exam.application_end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'To be announced'}
                </span>
                <span className="text-[10px] text-rose-500 font-medium mt-1 block">
                  {exam.days_left_application !== null && exam.days_left_application !== undefined && exam.days_left_application >= 0 ? `${exam.days_left_application} days remaining` : 'Closed'}
                </span>
              </div>

              {/* Exam Date */}
              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200/80">
                <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block">
                  Examination Date
                </span>
                <span className="text-sm font-bold text-indigo-950 mt-1 block">
                  {exam.exam_date ? new Date(exam.exam_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : exam.expected_exam_text || 'Tentative'}
                </span>
                <span className="text-[10px] text-indigo-600 font-semibold mt-1 block">
                  {exam.exam_date_status === 'ANNOUNCED' ? '✓ Confirmed Date' : '~ Expected'}
                </span>
              </div>

              {/* Result Date */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Expected Result
                </span>
                <span className="text-sm font-bold text-slate-900 mt-1 block">
                  {exam.result_date ? new Date(exam.result_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Post Examination'}
                </span>
                <span className="text-[10px] text-slate-500 font-medium mt-1 block">Scorecard & Cutoff</span>
              </div>
            </div>
          </div>

          {/* Eligibility, Fees & Selection Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Eligibility Criteria */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-brand-600" />
                <span>Eligibility & Qualifications</span>
              </h3>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 font-medium text-xs block mb-1">Educational Qualification</span>
                  <span className="font-semibold text-slate-800">{exam.education_qualification || 'Bachelor\'s Degree from a recognized University'}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 font-medium text-xs block mb-1">Age Limit</span>
                  <span className="font-semibold text-slate-800">{exam.age_limit || '18 to 32 years depending on post'}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 font-medium text-xs block mb-1">Nationality & Citizenship</span>
                  <span className="font-semibold text-slate-800">{exam.eligibility || 'Citizen of India'}</span>
                </div>
              </div>
            </div>

            {/* Application Fee & Selection Process */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                  <IndianRupee className="w-5 h-5 text-brand-600" />
                  <span>Application Fee Structure</span>
                </h3>

                {exam.application_fee ? (
                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 overflow-hidden text-xs">
                    {Object.entries(exam.application_fee).map(([catKey, feeVal]) => (
                      <div key={catKey} className="flex justify-between p-3 bg-white hover:bg-slate-50">
                        <span className="font-medium text-slate-700">{catKey}</span>
                        <span className="font-bold text-slate-900">{feeVal}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">General/OBC: ₹100 | SC/ST/Women: Exempted</p>
                )}
              </div>

              {exam.selection_process && exam.selection_process.length > 0 && (
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-brand-600" />
                    <span>Selection Process Stages</span>
                  </h3>

                  <div className="space-y-2">
                    {exam.selection_process.map((stage, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 text-xs font-semibold text-slate-800">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white text-[10px] font-bold shrink-0">
                          {sIdx + 1}
                        </div>
                        <span>{stage}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Syllabus Breakdown */}
      {activeTab === 'syllabus' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Official Examination Syllabus & Topic Weightage
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Database-driven subject breakdown with detailed topic lists.
              </p>
            </div>
          </div>

          {exam.syllabi && exam.syllabi.length > 0 ? (
            <div className="space-y-4">
              {exam.syllabi.map((syl) => (
                <SubjectCard key={syl.id} syllabus={syl} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl border border-dashed border-slate-300 bg-white">
              <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h4 className="font-bold text-slate-800">Syllabus Ingestion in Progress</h4>
              <p className="text-xs text-slate-500 mt-1">
                The detailed subject topic mapping for this exam is currently being verified.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Previous Year Papers */}
      {activeTab === 'papers' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Previous Year Question Papers & Answer Keys
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Download and view authenticated past examination papers from official recruitment archives.
            </p>
          </div>

          {exam.question_papers && exam.question_papers.length > 0 ? (
            <div className="space-y-3">
              {exam.question_papers.map((paper) => (
                <QuestionPaperCard key={paper.id} paper={paper} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl border border-dashed border-slate-300 bg-white">
              <FileText className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h4 className="font-bold text-slate-800">No Question Papers Available Yet</h4>
              <p className="text-xs text-slate-500 mt-1">
                Check back soon as previous question papers and official answer keys are indexed.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
