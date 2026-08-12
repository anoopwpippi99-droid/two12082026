import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Exam } from '../types';
import { ExamCard } from '../components/ExamCard';
import { Countdown } from '../components/Countdown';
import { LoadingSkeleton, EmptyState } from '../components/LoadingSkeleton';
import {
  LayoutDashboard,
  Heart,
  Clock,
  Calendar,
  AlertTriangle,
  Compass,
  CheckCircle2,
  Bell,
  Sparkles,
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [dashboardData, setDashboardData] = useState<{
    saved_exams: Exam[];
    upcoming_deadlines: Exam[];
    upcoming_exam_dates: Exam[];
    saved_exams_count: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login?redirect=dashboard');
      return;
    }

    const fetchDashboard = async () => {
      if (!isAuthenticated) return;
      try {
        const res = await api.get('/users/me/dashboard');
        setDashboardData(res.data.data);
      } catch (err) {
        console.error('Failed to load dashboard', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [isAuthenticated, authLoading, navigate]);

  const handleBookmarkToggle = (examId: number, isBookmarked: boolean) => {
    if (!isBookmarked && dashboardData) {
      // Remove from list
      setDashboardData({
        ...dashboardData,
        saved_exams: dashboardData.saved_exams.filter((e) => e.id !== examId),
        saved_exams_count: dashboardData.saved_exams_count - 1,
      });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-pulse">
        <div className="h-10 w-1/3 bg-slate-200 rounded-xl" />
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  const savedExams = dashboardData?.saved_exams || [];
  const upcomingDeadlines = dashboardData?.upcoming_deadlines || [];
  const upcomingExams = dashboardData?.upcoming_exam_dates || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-1">
            <LayoutDashboard className="w-4 h-4" />
            <span>Aspirant Personal Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, {user?.full_name}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track your saved examinations, application deadlines, and exam schedules in one place.
          </p>
        </div>

        <Link
          to="/exams"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>Find More Exams</span>
        </Link>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Saved Count */}
        <div className="p-6 rounded-3xl border border-slate-200/80 bg-white shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
            <Heart className="h-6 w-6 fill-rose-500" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900">{savedExams.length}</span>
            <span className="text-xs font-semibold text-slate-500 block">Saved Target Exams</span>
          </div>
        </div>

        {/* Closing Deadlines */}
        <div className="p-6 rounded-3xl border border-amber-200/80 bg-amber-50/50 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 shrink-0">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-amber-900">{upcomingDeadlines.length}</span>
            <span className="text-xs font-semibold text-amber-700 block">Upcoming Application Windows</span>
          </div>
        </div>

        {/* Approaching Exams */}
        <div className="p-6 rounded-3xl border border-indigo-200/80 bg-indigo-50/50 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 shrink-0">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-indigo-950">{upcomingExams.length}</span>
            <span className="text-xs font-semibold text-indigo-700 block">Upcoming Exam Dates</span>
          </div>
        </div>
      </div>

      {/* Deadlines Watchlist */}
      {upcomingDeadlines.length > 0 && (
        <div className="p-6 rounded-3xl border border-rose-200 bg-rose-50/30 space-y-4">
          <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
            <AlertTriangle className="w-4 h-4" />
            <span>Upcoming Application Deadlines for Your Saved Exams</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingDeadlines.map((exam) => (
              <div key={exam.id} className="p-4 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2">
                <div className="flex justify-between items-start">
                  <Link to={`/exams/${exam.slug || exam.id}`} className="font-bold text-sm text-slate-900 hover:text-brand-600">
                    {exam.short_name}
                  </Link>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                    {exam.days_left_application}d left
                  </span>
                </div>
                <p className="text-xs text-slate-500">{exam.organization}</p>
                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-400">Deadline: {new Date(exam.application_end_date!).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                  {exam.application_url && (
                    <a href={exam.application_url} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-600 hover:underline">
                      Apply Now →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Saved Exams Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Your Saved Examinations</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Personalized watchlist of competitive exams you are preparing for.
            </p>
          </div>
        </div>

        {savedExams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedExams.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                onBookmarkToggle={handleBookmarkToggle}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="You haven't saved any examinations yet"
            description="Explore upcoming exams and click the heart icon on any exam card to track application deadlines and countdowns here."
            actionText="Explore upcoming exams"
            onAction={() => navigate('/exams')}
          />
        )}
      </div>
    </div>
  );
};
