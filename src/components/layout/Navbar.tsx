import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Bell,
  UserCheck,
  Stethoscope,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Search,
  Wind,
  ChevronDown,
  Flame,
  Sidebar
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const { user, isAuthenticated, logout, switchDemoRole, setCurrentPage, currentPage, streakDays } = useAuth();
  const [showNotif, setShowNotif] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    { id: 1, title: 'Morning Speaking Practice', text: '5-minute Gentle Onset session ready.', time: 'Today' },
    { id: 2, title: 'Telehealth Confirmed', text: 'Session with Dr. Marcus Vance on Tuesday, 10:30 AM.', time: 'Yesterday' }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase();
    if (q.includes('doctor') || q.includes('therapist') || q.includes('consult')) {
      setCurrentPage('doctors');
    } else if (q.includes('counsel') || q.includes('anxiety') || q.includes('chat')) {
      setCurrentPage('ai_counselling');
    } else if (q.includes('exercise') || q.includes('technique') || q.includes('onset')) {
      setCurrentPage('exercises');
    } else if (q.includes('progress') || q.includes('score') || q.includes('analytics')) {
      setCurrentPage('progress');
    } else {
      setCurrentPage('speech_practice');
    }
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:px-6">
      {/* Left: Sidebar Toggle & Brand Identity */}
      <div className="flex items-center gap-3">
        {isAuthenticated && (
          <button
            onClick={onToggleSidebar}
            className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all border border-slate-200/80 bg-slate-50/80 shadow-2xs"
            aria-label={isSidebarOpen ? "Hide sidebar navigation" : "Unhide sidebar navigation"}
            title={isSidebarOpen ? "Hide sidebar menu" : "Unhide sidebar menu"}
          >
            {isSidebarOpen ? (
              <Sidebar className="h-4 w-4 text-slate-700 " />
            ) : (
              <Menu className="h-4 w-4 text-teal-700 " />
            )}
            <span className="hidden sm:inline text-xs font-bold text-slate-700 ">
              {isSidebarOpen ? "Hide Menu" : "Unhide Menu"}
            </span>
          </button>
        )}

        <button
          onClick={() => setCurrentPage(isAuthenticated ? (user?.role === 'therapist' ? 'admin' : 'dashboard') : 'landing')}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow-xs border border-teal-500/20 group-hover:scale-105 transition-transform bg-white ">
            <img
              src="/assets/aistudio/Gradient_Speech_and_Brain_Emblem_7d0b8ccf.png"
              alt="StutterCare AI"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-slate-900 leading-tight">
                StutterCare AI
              </span>
              <span className="rounded-md bg-teal-50 px-1.5 py-0.2 text-[10px] font-semibold text-teal-700 border border-teal-200/60 ">
                Clinical
              </span>
            </div>
            <span className="block text-[11px] text-slate-500 font-normal">
              Speech Therapy & Care
            </span>
          </div>
        </button>
      </div>

      {/* Center: Search & Quick Navigation (Desktop) */}
      {isAuthenticated && (
        <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center max-w-sm w-full mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exercises, techniques, therapists..."
              className="w-full rounded-full border border-slate-200 bg-slate-50/80 pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all "
            />
          </div>
        </form>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Calm Reset shortcut */}
        {isAuthenticated && (
          <button
            onClick={() => setCurrentPage('ai_counselling')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-teal-200 bg-teal-50/60 text-teal-800 text-xs font-semibold hover:bg-teal-100/70 transition-colors"
            title="Quick breathing and anxiety reset"
          >
            <Wind className="w-3.5 h-3.5 text-teal-600 " />
            <span>Calm Reset</span>
          </button>
        )}

        {/* Demo Role Switcher */}
        {isAuthenticated && (
          <div className="hidden lg:flex items-center bg-slate-100 p-0.5 rounded-full text-xs font-medium border border-slate-200 ">
            <button
              onClick={() => switchDemoRole('patient')}
              className={`px-2.5 py-1 rounded-full transition-all text-xs ${
                user?.role === 'patient'
                  ? 'bg-white text-teal-800 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Patient
            </button>
            <button
              onClick={() => switchDemoRole('therapist')}
              className={`px-2.5 py-1 rounded-full transition-all text-xs ${
                user?.role === 'therapist'
                  ? 'bg-white text-teal-800 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Clinician
            </button>
          </div>
        )}

        {/* Real-Time Streak Badge */}
        {isAuthenticated && (
          <button
            onClick={() => setCurrentPage('daily_plan')}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50/90 border border-amber-200/80 text-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors shadow-2xs"
            title="Real-Time Speech Streak • Click to view Daily Plan"
          >
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-600 animate-pulse" />
            <span>{streakDays}d Streak</span>
          </button>
        )}

        {/* Notifications */}
        {isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setShowNotif(!showNotif)}
              className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              title="Notifications"
              aria-label="View notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-teal-600" />
            </button>

            {showNotif && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-lg z-50">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 ">
                  <h4 className="text-xs font-bold text-slate-800 ">
                    Patient Updates
                  </h4>
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700 ">
                    2 New
                  </span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-lg bg-slate-50 p-2.5 hover:bg-teal-50/60 transition-colors cursor-pointer border border-slate-100 "
                      onClick={() => setShowNotif(false)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-800 ">{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{n.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* User Account Capsule */}
        {isAuthenticated ? (
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 rounded-lg py-1 px-2 hover:bg-slate-100 transition-colors"
            >
              <img
                src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.fullName}`}
                alt={user?.fullName}
                className="h-8 w-8 rounded-full border border-slate-200 object-cover bg-slate-100 "
              />
              <div className="hidden sm:block text-left text-xs">
                <span className="block font-semibold text-slate-900 leading-tight">
                  {user?.fullName}
                </span>
                <span className="block text-[11px] text-slate-500 ">
                  {user?.role === 'therapist' ? 'Clinician' : 'Patient'}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg z-50">
                <div className="px-3 py-2 border-b border-slate-100 ">
                  <p className="text-xs font-bold text-slate-900 ">{user?.fullName}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-700 ">
                    <ShieldCheck className="w-3 h-3" />
                    {user?.role === 'therapist' ? 'Licensed Specialist' : 'Verified Patient'}
                  </span>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setCurrentPage('profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    My Profile & Settings
                  </button>
                  {user?.role === 'therapist' && (
                    <button
                      onClick={() => {
                        setCurrentPage('admin');
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      Therapist Clinical Dashboard
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setCurrentPage('about');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    Clinical Therapy Protocols
                  </button>
                </div>
                <div className="border-t border-slate-100 pt-1 ">
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      logout();
                    }}
                    className="flex items-center gap-2 w-full text-left px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage('login')}
              className="text-xs font-semibold px-3 py-1.5 text-slate-700 hover:text-teal-700 "
            >
              Sign In
            </button>
            <button
              onClick={() => setCurrentPage('register')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white shadow-xs transition-colors"
            >
              Get Started
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
