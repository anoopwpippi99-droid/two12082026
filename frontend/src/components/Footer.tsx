import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Heart, ExternalLink, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md shadow-brand-500/20">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold text-slate-900">
                ExamHub <span className="text-brand-600">India</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              The reliable competitive examination discovery and tracking portal for Indian government recruitment, civil services, banking, railway, and state examinations.
            </p>

            <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-600 leading-snug">
                <strong className="text-slate-900 font-semibold">Strict Source Verification:</strong> All application links and dates are attributed directly to official gazettes, press releases, and recruitment portals.
              </p>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Top Categories
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/exams?category=ssc" className="hover:text-brand-600 transition-colors">
                  SSC Examinations (CGL, CHSL, MTS)
                </Link>
              </li>
              <li>
                <Link to="/exams?category=railway" className="hover:text-brand-600 transition-colors">
                  Railway / RRB (NTPC, ALP, Group D)
                </Link>
              </li>
              <li>
                <Link to="/exams?category=banking" className="hover:text-brand-600 transition-colors">
                  Banking & Finance (IBPS, SBI, RBI)
                </Link>
              </li>
              <li>
                <Link to="/exams?category=upsc" className="hover:text-brand-600 transition-colors">
                  UPSC Civil Services, NDA & CDS
                </Link>
              </li>
              <li>
                <Link to="/exams?category=state-psc" className="hover:text-brand-600 transition-colors">
                  State PSCs (TNPSC, UPPSC, BPSC)
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Resources */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Resources & Tools
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/exams?status=APPLICATION_OPEN" className="hover:text-brand-600 transition-colors">
                  🟢 Currently Open Applications
                </Link>
              </li>
              <li>
                <Link to="/exams?status=APPLICATION_CLOSING_SOON" className="hover:text-brand-600 transition-colors">
                  🔴 Application Deadlines This Week
                </Link>
              </li>
              <li>
                <Link to="/exams?sort_by=exam_date" className="hover:text-brand-600 transition-colors">
                  📅 Upcoming Exam Date Countdown
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-brand-600 transition-colors">
                  📚 Complete Subject Syllabi
                </Link>
              </li>
              <li>
                <Link to="/admin/collectors" className="hover:text-brand-600 transition-colors flex items-center gap-1">
                  <span>⚙ Ingestion Collectors Sync</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Portals */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Official Portals
            </h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-500">
              <li>
                <a href="https://ssc.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 flex items-center gap-1">
                  <span>ssc.gov.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://rrbapply.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 flex items-center gap-1">
                  <span>rrbapply.gov.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://upsc.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 flex items-center gap-1">
                  <span>upsc.gov.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://ibps.in" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 flex items-center gap-1">
                  <span>ibps.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 ExamHub India. Built for aspirants. All official trademarks belong to their respective authorities.</p>
          <div className="flex items-center gap-4 text-slate-500">
            <span>Timezone: Indian Standard Time (IST)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
