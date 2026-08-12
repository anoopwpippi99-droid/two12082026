import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Exam, Category, TimelineMilestone, ExamStats } from '../types';
import { SearchBar } from '../components/SearchBar';
import { ExamCard } from '../components/ExamCard';
import { DateTimeline } from '../components/DateTimeline';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import {
  Compass,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Calendar,
  Layers,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Zap,
} from 'lucide-react';

export const Home: React.FC = () => {
  const [featuredExams, setFeaturedExams] = useState<Exam[]>([]);
  const [closingSoonExams, setClosingSoonExams] = useState<Exam[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [timeline, setTimeline] = useState<TimelineMilestone[]>([]);
  const [stats, setStats] = useState<ExamStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featRes, closeRes, catRes, timeRes, statRes] = await Promise.all([
          api.get('/exams/featured?limit=6'),
          api.get('/exams?status=APPLICATION_CLOSING_SOON&page_size=3'),
          api.get('/categories'),
          api.get('/exams/timeline?limit=8'),
          api.get('/exams/stats'),
        ]);

        setFeaturedExams(featRes.data.data);
        setClosingSoonExams(closeRes.data.data);
        setCategories(catRes.data.data);
        setTimeline(timeRes.data.data);
        setStats(statRes.data.data);
      } catch (err) {
        console.error('Failed to load home page data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-200/80 bg-gradient-to-b from-white via-indigo-50/30 to-slate-50">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-bold shadow-sm animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>India's Most Accurate Competitive Exam Intelligence Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Prepare Smarter. <br />
              <span className="text-gradient">Never Miss an Exam.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
              Track upcoming competitive exams, live application deadlines, verified exam dates, syllabus breakdowns, and previous year question papers — all in one trusted portal.
            </p>

            {/* Global Search Bar */}
            <div className="pt-4 max-w-2xl mx-auto">
              <SearchBar autoFocus={false} />
            </div>

            {/* Quick Action CTAs */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/exams"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/25 transition-all hover:scale-105"
              >
                <Compass className="w-4 h-4" />
                <span>Explore All Examinations</span>
              </Link>

              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-sm shadow-sm transition-all hover:border-slate-400"
              >
                <Layers className="w-4 h-4 text-slate-500" />
                <span>Browse by Category</span>
              </Link>
            </div>
          </div>

          {/* Key Metrics Stats Bar */}
          {stats && (
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 block">
                  {stats.total_exams}
                </span>
                <span className="text-xs font-semibold text-slate-500 mt-1 block">
                  Major Exams Tracked
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-emerald-200/80 shadow-sm text-center">
                <div className="flex items-center justify-center gap-1.5 text-emerald-700 font-extrabold text-2xl sm:text-3xl">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                  {stats.applications_open}
                </div>
                <span className="text-xs font-semibold text-emerald-700 mt-1 block">
                  Applications Open Now
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-rose-200/80 shadow-sm text-center">
                <div className="flex items-center justify-center gap-1.5 text-rose-700 font-extrabold text-2xl sm:text-3xl">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  {stats.applications_closing_soon}
                </div>
                <span className="text-xs font-semibold text-rose-700 mt-1 block">
                  Closing Soon (&lt; 7 Days)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-indigo-200/80 shadow-sm text-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-indigo-700 block">
                  {stats.exam_dates_announced}
                </span>
                <span className="text-xs font-semibold text-indigo-700 mt-1 block">
                  Official Exam Dates Set
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Urgent Deadlines Alert Banner */}
      {closingSoonExams.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-5 rounded-3xl bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 text-white shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md shrink-0">
                  <AlertTriangle className="w-6 h-6 text-white animate-bounce" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold">
                    Urgent Application Deadlines Approaching!
                  </h3>
                  <p className="text-xs sm:text-sm text-rose-100 mt-0.5">
                    Don't miss out on these national recruitment windows closing this week.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {closingSoonExams.map((exam) => (
                  <Link
                    key={exam.id}
                    to={`/exams/${exam.slug || exam.id}`}
                    className="px-3.5 py-1.5 rounded-xl bg-white text-slate-900 hover:bg-rose-50 text-xs font-bold shadow transition-all hover:scale-105 flex items-center gap-1.5"
                  >
                    <span>{exam.short_name}</span>
                    <span className="text-rose-600 font-extrabold">({exam.days_left_application}d left)</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Important Examinations Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-1">
              <Zap className="w-4 h-4" />
              <span>Major Competitive Recruitment</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Important Upcoming Examinations
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              High-priority Central & State exams with verified notifications and active timelines.
            </p>
          </div>

          <Link
            to="/exams"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700 hover:underline shrink-0"
          >
            <span>View all examinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        )}
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DateTimeline milestones={timeline} />
      </section>

      {/* Browse by Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Target Your Sector</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Browse by Examination Category
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Explore exams categorized by government sector, conducting commission, or specialty.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/exams?category=${cat.slug}`}
              className="group p-5 rounded-2xl border border-slate-200/80 bg-white hover:border-brand-300 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                    <Layers className="h-5 w-5" />
                  </div>
                  {cat.exam_count !== undefined && cat.exam_count > 0 && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {cat.exam_count} Active
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors text-base">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                  {cat.description || `${cat.name} Examinations & Notifications`}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-600 group-hover:translate-x-1 transition-transform">
                <span>Explore category</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust & Source Verification Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-slate-900 text-white p-8 lg:p-12 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Ingestion Pipeline</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Transparent, Source-Attributed Data You Can Trust.
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Every date, syllabus topic, and link on ExamHub is mapped to its original official source URL. We strictly distinguish confirmed announcements from expected schedules so students prepare with absolute clarity.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Direct official application links</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified notification documents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Legitimate question paper archives</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
