import { useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';

export type PlatformPillar =
  | 'overview'
  | 'education'
  | 'money'
  | 'life'
  | 'tech'
  | 'challenges'
  | 'dashboard';

interface NavbarProps {
  activePillar: PlatformPillar;
  onSelectPillar: (pillar: PlatformPillar) => void;
  onJumpToFeedback: () => void;
}

const NAV_ITEMS: { id: PlatformPillar; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'education', label: 'Education Hub' },
  { id: 'money', label: 'Money Matters' },
  { id: 'life', label: 'Life Skills' },
  { id: 'tech', label: 'Tech & Quests' },
];

export function Navbar({
  activePillar,
  onSelectPillar,
  onJumpToFeedback,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleChoose = (pillar: PlatformPillar) => {
    setMobileOpen(false);
    onSelectPillar(pillar);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#070d1d]/92 backdrop-blur-md border-b border-slate-200 dark:border-white/10 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Crest + Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleChoose('overview');
          }}
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 hover:text-teal-700 dark:hover:text-[#65e6c4] transition-colors"
        >
          <span className="w-8 h-8 rounded-lg bg-teal-600/10 dark:bg-[#65e6c4]/15 border border-teal-600/25 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] inline-flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4" />
          </span>
          <span>EduSpark</span>
        </a>

        {/* Zone 2: Clean 5-item single-line navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activePillar === item.id ||
              (item.id === 'tech' && activePillar === 'challenges');
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleChoose(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 underline-offset-4 ${
                  isActive
                    ? 'text-teal-700 dark:text-[#65e6c4] font-semibold underline'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleChoose('dashboard')}
            className={`hidden lg:inline-flex items-center justify-center px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePillar === 'dashboard'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-[#070d1d]'
                : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
            }`}
          >
            Dashboard
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-white dark:bg-[#0e1730] border-t border-slate-200 dark:border-white/10 px-4 py-4 flex flex-col gap-1.5"
        >
          {[
            { id: 'overview' as const, label: 'Overview & Welcome' },
            { id: 'education' as const, label: 'Education Hub & EduSpark AI (Classes 1–10)' },
            { id: 'money' as const, label: 'Money Matters & Virtual Stock Simulator' },
            { id: 'life' as const, label: 'Life Skills, AI Life Assistant & Habits' },
            { id: 'tech' as const, label: 'Technology & Future Skills' },
            { id: 'challenges' as const, label: 'Daily Challenges & Streaks' },
          ].map((item) => {
            const active = activePillar === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleChoose(item.id)}
                className={`min-h-[44px] px-3.5 rounded-lg text-left text-sm font-medium flex items-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-600/10 text-teal-700 dark:bg-[#65e6c4]/15 dark:text-[#65e6c4] font-semibold'
                    : 'text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToFeedback();
            }}
            className="min-h-[44px] px-3.5 rounded-lg text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 flex items-center transition-colors cursor-pointer"
          >
            Student Feedback
          </button>

          <button
            type="button"
            onClick={() => handleChoose('dashboard')}
            className="mt-2 w-full min-h-[44px] px-4 rounded-lg text-sm font-bold bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] transition-colors cursor-pointer"
          >
            Open Student Dashboard
          </button>
        </nav>
      )}
    </header>
  );
}
