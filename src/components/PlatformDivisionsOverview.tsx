import {
  ArrowRight,
  BookMarked,
  Compass,
  Cpu,
  GraduationCap,
  LayoutDashboard,
  Mic,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { usePlatformProgress } from '../context/PlatformProgressContext';
import { INDIAN_STATES, getBoardDisplayName } from '../data/indiaCurriculum';
import type { PlatformPillar } from './Navbar';

interface PlatformDivisionsOverviewProps {
  onSelectPillar: (pillar: PlatformPillar) => void;
  onOpenAiCompanion: () => void;
  onOpenChapterNotes: () => void;
}

export function PlatformDivisionsOverview({
  onSelectPillar,
  onOpenAiCompanion,
  onOpenChapterNotes,
}: PlatformDivisionsOverviewProps) {
  const { data, achievements } = usePlatformProgress();

  const completedDaily = data.dailyChallengeState.completedIds.length;
  const unlockedBadges = achievements.filter((a) => a.unlocked).length;
  const currentState =
    INDIAN_STATES.find((s) => s.id === data.studentProfile.stateId) ??
    INDIAN_STATES[0];
  const currentBoard = getBoardDisplayName(
    data.studentProfile.stateId,
    data.studentProfile.boardId
  );

  const cards: {
    number: string;
    title: string;
    meta: string;
    description: string;
    cta: string;
    icon: typeof GraduationCap;
    action: () => void;
  }[] = [
    {
      number: '01',
      title: 'EduSpark AI Assistant',
      meta: 'Voice · Text · Image Solver · EN / తెలుగు / हिन्दी',
      description:
        'Your unified Smart Learning Companion—speak naturally, type questions, or upload textbook photos for step-by-step answers and natural voice playback.',
      cta: 'Open EduSpark AI',
      icon: Mic,
      action: onOpenAiCompanion,
    },
    {
      number: '02',
      title: 'Education Hub (Classes 1–10)',
      meta: `${currentState.name} · ${currentBoard} · Class ${data.studentProfile.classLevel}`,
      description:
        'Select your State, Board (CBSE, CISCE/ICSE, AP SSC, Telangana SSC, or State Board), Class (1–10), Subject, Chapter, and structured Lessons.',
      cta: 'Open Education Hub',
      icon: GraduationCap,
      action: () => onSelectPillar('education'),
    },
    {
      number: '03',
      title: 'Daily Challenges',
      meta: `${completedDaily}/5 Today · ${data.xp} XP · ${data.streakDays}d Streak`,
      description:
        'Tackle Daily Learning Tasks, General Knowledge, Science Facts, Maths Thinking Puzzles, and Vocabulary Challenges to grow streaks & badges.',
      cta: 'Open Daily Challenges',
      icon: Zap,
      action: () => onSelectPillar('challenges'),
    },
    {
      number: '04',
      title: 'Chapter-Wise Notes',
      meta: `${data.savedNotes.length} Saved Notes · Definitions · Q&A · Formulas`,
      description:
        'Read easy explanations, important definitions, formulas, exam Q&A, chapter summaries, and everyday-life examples—and save favorites to your Dashboard.',
      cta: 'Browse Chapter Notes',
      icon: BookMarked,
      action: onOpenChapterNotes,
    },
    {
      number: '05',
      title: 'Money Matters',
      meta: '12 Finance Topics · Virtual Stock Simulator',
      description:
        'Understand shares, NSE & BSE, IPOs, mutual funds, SIPs, budgeting, compounding, and risk vs. return—plus ₹1,00,000 practice simulator.',
      cta: 'Explore Money Matters',
      icon: TrendingUp,
      action: () => onSelectPillar('money'),
    },
    {
      number: '06',
      title: 'Life Skills & Growth',
      meta: '11 Life Lessons · AI Life Assistant · Habit Tracker',
      description:
        'Master exam stress, confidence, time management, failure recovery, goals, habits, and responsible AI life guidance.',
      cta: 'Open Life Skills',
      icon: Compass,
      action: () => onSelectPillar('life'),
    },
    {
      number: '07',
      title: 'Technology & Future Skills',
      meta: '9 Modern Modules · Computer Basics to AI',
      description:
        'Build practical fluency in AI, Coding, Computer Basics, Digital Skills, Cybersecurity Awareness, Entrepreneurship, Business Basics & Innovation.',
      cta: 'Explore Future Tech',
      icon: Cpu,
      action: () => onSelectPillar('tech'),
    },
    {
      number: '08',
      title: 'Student Dashboard',
      meta: `${unlockedBadges} Badges · ${data.recentChapters.length} Recent Chapters`,
      description:
        'See your selected State, Board & Class, recently studied chapters, saved notes, learning progress, daily goals, and achievement badges.',
      cta: 'Open Dashboard',
      icon: LayoutDashboard,
      action: () => onSelectPillar('dashboard'),
    },
  ];

  return (
    <section
      id="divisions"
      className="py-14 sm:py-20 bg-slate-50 dark:bg-[#070d1d] border-b border-slate-200 dark:border-white/10 scroll-mt-16 transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
              All-in-One India Student Platform
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Everything Students Need Across Classes 1–10
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAiCompanion}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0e1730] hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs sm:text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2 self-start md:self-auto cursor-pointer transition-colors"
          >
            Talk to EduSpark AI
            <ArrowRight className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.number}
                className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 hover:border-teal-600/50 dark:hover:border-white/25 shadow-sm dark:shadow-none p-5 flex flex-col justify-between gap-5 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-teal-600/10 dark:bg-[#65e6c4]/15 border border-teal-600/25 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] inline-flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {card.number}
                    </span>
                  </div>

                  <div className="text-xs text-teal-700 dark:text-[#65e6c4] mb-1 font-semibold truncate">
                    {card.meta}
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={card.action}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/15 hover:bg-teal-600 hover:text-white hover:border-teal-600 dark:hover:bg-[#65e6c4] dark:hover:text-[#070d1d] dark:hover:border-[#65e6c4] text-xs sm:text-sm font-bold text-slate-900 dark:text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
