import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Mic,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  MessageSquareHeart,
  CheckCircle2,
  Award,
  Lock
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setCurrentPage, isAuthenticated } = useAuth();

  const handleStartPractice = () => {
    if (isAuthenticated) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('login');
    }
  };

  const handleFindTherapist = () => {
    if (isAuthenticated) {
      setCurrentPage('doctors');
    } else {
      setCurrentPage('login');
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 pb-16 pt-4">
      {/* Hero Section */}
      <section
        id="landing-hero"
        className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white via-white to-[#F0FDFA]/50 p-8 sm:p-14 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_12px_32px_-8px_rgba(15,23,42,0.06)] text-center space-y-6 max-w-4xl mx-auto"
      >
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
          Compassionate Speech Therapy & AI-Powered Fluency Practice
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Build lasting speaking ease and confidence. Practice daily motor-speech techniques, connect with licensed Speech-Language Pathologists, and receive empathetic AI counselling.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <button
            onClick={handleStartPractice}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:shadow transition-all"
          >
            Start Patient Practice <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleFindTherapist}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 hover:border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-all shadow-2xs"
          >
            <Stethoscope className="w-4 h-4 text-teal-700" />
            <span>Find a Speech Therapist</span>
            {!isAuthenticated && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200/70 ml-1">
                <Lock className="w-3 h-3 text-teal-600" />
                Sign In
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-5 text-xs font-medium text-slate-500 border-t border-slate-100">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Evidence-informed
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" /> Private & confidential
          </span>
          <span className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-500" /> SLP-reviewed
          </span>
        </div>
      </section>

      {/* 3 Pillars of Care */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_6px_20px_-6px_rgba(15,23,42,0.04)] hover:border-teal-200 hover:shadow-[0_4px_20px_-4px_rgba(15,118,110,0.08)] transition-all space-y-3.5">
          <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center">
            <Mic className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-slate-900">
            Daily Guided Practice
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Targeted drills for gentle phonatory onset, continuous speech flow, and pacing control calibrated to your personal baseline.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_6px_20px_-6px_rgba(15,23,42,0.04)] hover:border-sky-200 hover:shadow-[0_4px_20px_-4px_rgba(2,132,199,0.08)] transition-all space-y-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 text-sky-700 flex items-center justify-center">
            <MessageSquareHeart className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-slate-900">
            AI Speech Counsellor
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            CBT-informed conversational partner available 24/7 to practice upcoming phone calls, presentations, and manage situational speaking anxiety.
          </p>
        </div>

        <div
          onClick={handleFindTherapist}
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_6px_20px_-6px_rgba(15,23,42,0.04)] space-y-3.5 cursor-pointer hover:border-teal-300 hover:shadow-[0_6px_24px_-6px_rgba(15,118,110,0.12)] transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between mt-3.5">
              <h3 className="font-display font-bold text-base text-slate-900">
                Licensed SLP Directory
              </h3>
              {!isAuthenticated && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200/80">
                  <Lock className="w-2.5 h-2.5 text-slate-400" /> Protected
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
              Connect with certified Speech-Language Pathologists for 1-on-1 clinical assessments, personalized care plans, and regular check-ins.
            </p>
          </div>
          <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-teal-700 group-hover:translate-x-0.5 transition-transform">
            <span>{isAuthenticated ? 'Browse Verified Therapists' : 'Sign In to Access Directory'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
