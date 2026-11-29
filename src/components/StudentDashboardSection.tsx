import {
  ArrowRight,
  Award,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { SCHOOL_SUBJECTS } from '../data/subjects';
import {
  CURRICULUM_LESSONS,
  INDIAN_STATES,
  getBoardDisplayName,
} from '../data/indiaCurriculum';
import { FINANCE_LESSONS, getSimulatedStockPrices } from '../data/financeData';
import { LIFE_SKILL_LESSONS } from '../data/lifeAndGrowthData';
import { FUTURE_TECH_MODULES } from '../data/techAndChallengesData';
import { getTodayKey, usePlatformProgress } from '../context/PlatformProgressContext';
import type { PlatformPillar } from './Navbar';

interface StudentDashboardSectionProps {
  onNavigatePillar: (pillar: PlatformPillar) => void;
  onOpenLesson: (lessonId: string) => void;
}

export function StudentDashboardSection({
  onNavigatePillar,
  onOpenLesson,
}: StudentDashboardSectionProps) {
  const {
    data,
    level,
    xpIntoLevel,
    achievements,
    toggleGoal,
    toggleSavedNote,
    togglePlusWaitlist,
  } = usePlatformProgress();

  const totalLessonsAvailable =
    CURRICULUM_LESSONS.length +
    FINANCE_LESSONS.length +
    LIFE_SKILL_LESSONS.length +
    FUTURE_TECH_MODULES.length;
  const completedLessonsCount = data.completedLessons.length;
  const learningPercent = Math.min(
    100,
    Math.round((completedLessonsCount / totalLessonsAvailable) * 100)
  );

  const selectedState =
    INDIAN_STATES.find((s) => s.id === data.studentProfile.stateId) ??
    INDIAN_STATES[0];
  const boardName = getBoardDisplayName(
    data.studentProfile.stateId,
    data.studentProfile.boardId
  );

  const savedNoteLessons = CURRICULUM_LESSONS.filter((lesson) =>
    data.savedNotes.includes(lesson.id)
  );

  const todayKey = getTodayKey();
  const habitsDoneToday = data.habits.filter((h) =>
    h.dates.includes(todayKey)
  ).length;
  const dailyChallengesDoneToday = data.dailyChallengeState.completedIds.length;
  const unlockedBadgesCount = achievements.filter((a) => a.unlocked).length;
  const completedGoalsCount = data.goals.filter((g) => g.done).length;

  const prices = getSimulatedStockPrices(data.portfolio.marketTick);
  const holdingsValue = Object.values(data.portfolio.holdings).reduce(
    (sum, h) => sum + h.shares * (prices[h.symbol] ?? h.avgPrice),
    0
  );
  const totalVirtualPortfolio = data.portfolio.virtualCash + holdingsValue;

  return (
    <div className="bg-slate-50 dark:bg-[#070d1d] transition-colors">
      <section className="pt-10 pb-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e1730] dark:to-[#070d1d] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
              Personal Learning Overview · Classes 1–10
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Student Dashboard
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
              Track your State, Board &amp; Class, recently studied chapters, saved notes,
              learning progress, daily goals, streaks, and achievement badges—stored
              privately on your device.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Privacy-First Local Storage · Zero Login Required
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Selected State, Board & Class Card */}
          <div className="rounded-2xl bg-gradient-to-r from-teal-50 to-sky-50 dark:from-[#132043] dark:to-[#0e1730] border border-teal-200 dark:border-white/15 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-teal-600/15 dark:bg-[#65e6c4]/15 border border-teal-600/25 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] inline-flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4]">
                  Active Academic Profile
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Class {data.studentProfile.classLevel} · {boardName} ·{' '}
                  {selectedState.name}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  EduSpark AI answers and Education Hub chapters automatically adapt to
                  your selected State, Board, and Class.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigatePillar('education')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              Change State / Board / Class
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Top KPI Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Learning Progress</span>
                <BookOpen className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                {completedLessonsCount} / {totalLessonsAvailable}
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-teal-600 dark:bg-[#65e6c4] rounded-full"
                  style={{ width: `${learningPercent}%` }}
                />
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {learningPercent}% completed
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Daily Streak &amp; XP</span>
                <Flame className="w-4 h-4 text-amber-500 dark:text-amber-300" />
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-teal-700 dark:text-[#65e6c4]">
                {data.streakDays}d · {data.xp} XP
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-amber-500 dark:bg-amber-300 rounded-full"
                  style={{ width: `${xpIntoLevel}%` }}
                />
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Level {level} ({xpIntoLevel}/100 XP)
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Habits &amp; Daily Challenges</span>
                <Zap className="w-4 h-4 text-sky-600 dark:text-sky-300" />
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                {habitsDoneToday} / {data.habits.length} Habits
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                {dailyChallengesDoneToday} / 5 Daily Challenges today
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Badges &amp; Saved Notes</span>
                <Award className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                {unlockedBadgesCount} / {achievements.length} Badges
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                {savedNoteLessons.length} Saved Notes · {completedGoalsCount}/{data.goals.length} Goals
              </div>
            </div>
          </div>

          {/* Recently Studied Chapters & Saved Notes Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Recently Studied Chapters */}
            <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Recently Studied Chapters
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigatePillar('education')}
                  className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] hover:underline cursor-pointer"
                >
                  Open Hub
                </button>
              </div>

              {data.recentChapters.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  No chapters marked studied yet. Open any chapter in the Education Hub
                  and click <strong>Mark Studied</strong> to log it here!
                </div>
              ) : (
                <div className="space-y-2.5">
                  {data.recentChapters.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenLesson(item.id)}
                      className="w-full text-left p-3.5 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 hover:border-teal-600 dark:hover:border-[#65e6c4] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {item.subject} · {item.classLabel}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-teal-700 dark:text-[#65e6c4] shrink-0">
                        {item.studiedAt}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Notes */}
            <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookmarkCheck className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Saved Chapter Notes
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {savedNoteLessons.length} saved
                </span>
              </div>

              {savedNoteLessons.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Click <strong>Save Note</strong> inside any Education Hub lesson to keep
                  your favorite exam summaries right here for fast revision.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {savedNoteLessons.map((note) => (
                    <div
                      key={note.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenLesson(note.id)}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-slate-900 dark:text-white truncate hover:text-teal-700 dark:hover:text-[#65e6c4]">
                          {note.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          Class {note.classLevels.join('–')} · {note.subjectName}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedNote(note.id)}
                        aria-label={`Remove saved note ${note.title}`}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-red-500 dark:hover:text-red-300 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Subject Chapter Progress & Personal Goals Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Subject Progress */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Core Subjects Chapter Progress
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Track studied lessons across major school subject areas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigatePillar('education')}
                  className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  Open Hub
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {SCHOOL_SUBJECTS.map((subj) => {
                  const chapters = CURRICULUM_LESSONS.filter(
                    (n) => n.subjectId === subj.id
                  );
                  const done = chapters.filter((n) =>
                    data.completedLessons.includes(n.id)
                  ).length;
                  const pct =
                    chapters.length > 0
                      ? Math.round((done / chapters.length) * 100)
                      : 0;

                  return (
                    <div
                      key={subj.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: subj.accentHex }}
                          />
                          <span className="font-semibold text-slate-900 dark:text-white truncate">
                            {subj.title}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full max-w-xs rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: subj.accentHex,
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <span className="font-mono tabular-nums text-xs text-slate-600 dark:text-slate-300">
                          {done} / {chapters.length} lessons ({pct}%)
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigatePillar('education')}
                          className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-semibold text-slate-900 dark:text-white transition-colors cursor-pointer"
                        >
                          Study
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Daily Learning Goals + Virtual Stock Snapshot */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Daily Learning Goals
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigatePillar('life')}
                    className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] hover:underline cursor-pointer"
                  >
                    Manage All
                  </button>
                </div>

                {data.goals.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No goals added yet. Head to Life Skills to set daily goals.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {data.goals.slice(0, 5).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => toggleGoal(g.id)}
                        className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 hover:border-teal-600/50 dark:hover:border-white/25 flex items-center gap-3 cursor-pointer"
                      >
                        <span
                          className={`w-5 h-5 rounded-md border inline-flex items-center justify-center shrink-0 ${
                            g.done
                              ? 'bg-teal-600 border-teal-600 text-white dark:bg-[#65e6c4] dark:border-[#65e6c4] dark:text-[#070d1d]'
                              : 'border-slate-300 dark:border-white/25 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span
                          className={`text-xs sm:text-sm flex-1 truncate ${
                            g.done
                              ? 'line-through text-slate-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {g.title}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Virtual Stock Simulator
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigatePillar('money')}
                    className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] hover:underline cursor-pointer"
                  >
                    Open Market
                  </button>
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold text-teal-700 dark:text-[#65e6c4]">
                  ₹{totalVirtualPortfolio.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Virtual Cash: ₹{data.portfolio.virtualCash.toLocaleString('en-IN')} ·{' '}
                  {data.portfolio.trades.length} Simulated Trades
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Row */}
          <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Achievement Badges
              </h2>
              <button
                type="button"
                onClick={() => onNavigatePillar('challenges')}
                className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                Earn XP in Daily Challenges
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-3.5 rounded-xl border ${
                    ach.unlocked
                      ? 'bg-teal-50 dark:bg-[#132043] border-teal-500/40 dark:border-[#65e6c4]/40'
                      : 'bg-slate-50 dark:bg-[#070d1d] border-slate-200 dark:border-white/10 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono font-semibold text-teal-700 dark:text-[#65e6c4]">
                      {ach.category}
                    </span>
                    {ach.unlocked && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 dark:text-[#65e6c4]" />
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {ach.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {ach.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Learning Free Card */}
          <div className="rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 dark:from-[#0e1730] dark:to-[#132043] border border-teal-200 dark:border-white/15 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                <ShieldCheck className="w-4 h-4" />
                <span>Core Learning Always Free · Optional Future Plus Roadmap</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Essential Education &amp; Life Tools Are 100% Free
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
                Classes 1–10 lessons, chapter notes, EduSpark AI voice/text/image companion,
                AI Life Assistant, Money Matters, and Daily Challenges remain free for
                students. Optional future{' '}
                <span className="text-slate-900 dark:text-white font-semibold">
                  EduSpark Plus
                </span>{' '}
                study-pack tools are planned with zero fake checkouts or paywalls.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
              <button
                type="button"
                onClick={togglePlusWaitlist}
                className={`min-h-[46px] px-5 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  data.plusWaitlistJoined
                    ? 'bg-white dark:bg-white/10 text-teal-700 dark:text-[#65e6c4] border border-teal-600/40 dark:border-[#65e6c4]/40'
                    : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                }`}
              >
                {data.plusWaitlistJoined
                  ? 'Saved Interest for EduSpark Plus'
                  : 'Notify Me When Plus Launches'}
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400 text-center">
                No payment required · Local preview preference only
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
