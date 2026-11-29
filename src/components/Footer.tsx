import type { PlatformPillar } from './Navbar';

interface FooterProps {
  onSelectPillar: (pillar: PlatformPillar) => void;
  onJumpToFeedback: () => void;
}

export function Footer({ onSelectPillar, onJumpToFeedback }: FooterProps) {
  return (
    <footer className="bg-slate-100 dark:bg-[#050914] text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <div className="font-display text-xl font-bold text-teal-700 dark:text-[#65e6c4] mb-1">
            EduSpark
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Learn Smarter. Grow Better. Build Your Future. · Classes 1–10 India Learning Platform
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-300"
        >
          {[
            { id: 'overview' as const, label: 'Overview' },
            { id: 'education' as const, label: 'Education Hub' },
            { id: 'money' as const, label: 'Money Matters' },
            { id: 'life' as const, label: 'Life Skills' },
            { id: 'tech' as const, label: 'Future Tech' },
            { id: 'challenges' as const, label: 'Daily Challenges' },
            { id: 'dashboard' as const, label: 'Dashboard' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPillar(item.id)}
              className="hover:text-teal-700 dark:hover:text-[#65e6c4] transition-colors whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onJumpToFeedback}
            className="hover:text-teal-700 dark:hover:text-[#65e6c4] transition-colors whitespace-nowrap cursor-pointer"
          >
            Feedback
          </button>
        </nav>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          © 2026 EduSpark. Learn Today. Lead Tomorrow.
        </p>
      </div>
    </footer>
  );
}
