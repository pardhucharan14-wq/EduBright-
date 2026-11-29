import { useMemo, useRef, useState, useEffect } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { usePlatformProgress } from '../context/PlatformProgressContext';
import {
  INDIAN_STATES,
  getBoardDisplayName,
  searchPlatformContent,
  type GlobalSearchResult,
} from '../data/indiaCurriculum';
import type { PlatformPillar } from './Navbar';

interface WorkspaceBarProps {
  onSelectSearchResult: (result: GlobalSearchResult) => void;
  onNavigatePillar: (pillar: PlatformPillar) => void;
}

export function WorkspaceBar({
  onSelectSearchResult,
  onNavigatePillar,
}: WorkspaceBarProps) {
  const { theme, toggleTheme, data } = usePlatformProgress();
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(() => searchPlatformContent(query), [query]);

  const currentState =
    INDIAN_STATES.find((s) => s.id === data.studentProfile.stateId) ??
    INDIAN_STATES[0];
  const boardName = getBoardDisplayName(
    data.studentProfile.stateId,
    data.studentProfile.boardId
  );

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className="bg-slate-100/90 dark:bg-[#0a1226] border-b border-slate-200 dark:border-white/10 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Global Platform Search */}
        <div ref={containerRef} className="relative flex-1 max-w-xl">
          <div className="flex items-center gap-2 min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 focus-within:border-teal-600 dark:focus-within:border-[#65e6c4] transition-colors">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search subjects, chapters, notes, boards, money, life skills, tech..."
              aria-label="Search across all EduSpark learning sections"
              className="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDropdownOpen(false);
                }}
                aria-label="Clear search"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {dropdownOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Search results"
              className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-xl max-h-80 overflow-y-auto p-1.5"
            >
              {results.length === 0 ? (
                <div className="px-3 py-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center">
                  No direct matches for &ldquo;{query.trim()}&rdquo;. Try Trigonometry,
                  AP SSC, Mutual Funds, Exam Stress, or Coding.
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSearchResult(item);
                      setDropdownOpen(false);
                      setQuery('');
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-teal-700 dark:text-[#65e6c4] font-semibold">
                        {item.category}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0" />
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Right Controls: Selected State/Board/Class Quick Jump + Theme Switch */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigatePillar('education')}
            title="Change State, Board, or Class (1–10)"
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 transition-colors cursor-pointer truncate max-w-[260px]"
          >
            <GraduationCap className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0" />
            <span className="truncate">
              Class {data.studentProfile.classLevel} · {boardName} · {currentState.name}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'
            }
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-semibold text-slate-800 dark:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
