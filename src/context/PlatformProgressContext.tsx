import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BoardTypeId } from '../data/indiaCurriculum';

export const PLATFORM_STORAGE_KEY = 'eduspark_platform_progress_v1';
export const THEME_STORAGE_KEY = 'eduspark_theme_v1';

export type ThemeMode = 'dark' | 'light';

export interface StudentAcademicProfile {
  stateId: string;
  boardId: BoardTypeId;
  classLevel: number;
}

export interface RecentChapterEntry {
  id: string;
  title: string;
  subject: string;
  classLabel: string;
  studiedAt: string;
}

export interface GoalItem {
  id: string;
  title: string;
  category: 'Study' | 'Finance' | 'Health' | 'Skill';
  done: boolean;
  createdAt: string;
}

export interface HabitItem {
  id: string;
  title: string;
  dates: string[]; // YYYY-MM-DD
}

export interface VirtualHolding {
  symbol: string;
  name: string;
  shares: number;
  avgPrice: number;
}

export interface VirtualTrade {
  id: string;
  type: 'BUY' | 'SELL';
  symbol: string;
  name: string;
  shares: number;
  price: number;
  total: number;
  tick: number;
  timestamp: string;
}

export interface VirtualPortfolioState {
  virtualCash: number;
  holdings: Record<string, VirtualHolding>;
  trades: VirtualTrade[];
  marketTick: number;
  realizedPnl: number;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: 'Education' | 'Money' | 'Life' | 'Tech' | 'Streak';
  unlocked: boolean;
}

interface PlatformProgressData {
  xp: number;
  streakDays: number;
  lastActiveDate: string | null;
  completedLessons: string[];
  savedNotes: string[];
  recentChapters: RecentChapterEntry[];
  studentProfile: StudentAcademicProfile;
  dailyChallengeState: {
    date: string;
    completedIds: string[];
  };
  goals: GoalItem[];
  habits: HabitItem[];
  completedGrowthChallenges: string[];
  portfolio: VirtualPortfolioState;
  plusWaitlistJoined: boolean;
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const INITIAL_PORTFOLIO: VirtualPortfolioState = {
  virtualCash: 100000,
  holdings: {},
  trades: [],
  marketTick: 0,
  realizedPnl: 0,
};

const DEFAULT_PROFILE: StudentAcademicProfile = {
  stateId: 'ap',
  boardId: 'state',
  classLevel: 10,
};

function createInitialData(): PlatformProgressData {
  return {
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    completedLessons: [],
    savedNotes: [],
    recentChapters: [],
    studentProfile: DEFAULT_PROFILE,
    dailyChallengeState: {
      date: getTodayKey(),
      completedIds: [],
    },
    goals: [
      {
        id: 'goal-starter-1',
        title: 'Revise one chapter note and practice with EduSpark AI',
        category: 'Study',
        done: false,
        createdAt: getTodayKey(),
      },
      {
        id: 'goal-starter-2',
        title: 'Practice one virtual stock or compounding scenario',
        category: 'Finance',
        done: false,
        createdAt: getTodayKey(),
      },
    ],
    habits: [
      { id: 'habit-1', title: '25 min focused study without phone distractions', dates: [] },
      { id: 'habit-2', title: 'Sleep 7.5+ hours & take short movement breaks', dates: [] },
      { id: 'habit-3', title: 'Learn 1 new life, money, or tech skill today', dates: [] },
    ],
    completedGrowthChallenges: [],
    portfolio: INITIAL_PORTFOLIO,
    plusWaitlistJoined: false,
  };
}

function loadPlatformData(): PlatformProgressData {
  const defaults = createInitialData();
  try {
    const raw = localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PlatformProgressData>;
    const today = getTodayKey();

    const dailyState =
      parsed.dailyChallengeState && parsed.dailyChallengeState.date === today
        ? {
            date: today,
            completedIds: Array.isArray(parsed.dailyChallengeState.completedIds)
              ? parsed.dailyChallengeState.completedIds
              : [],
          }
        : { date: today, completedIds: [] };

    const parsedProfile = parsed.studentProfile;
    const studentProfile: StudentAcademicProfile =
      parsedProfile &&
      typeof parsedProfile.stateId === 'string' &&
      (parsedProfile.boardId === 'state' ||
        parsedProfile.boardId === 'cbse' ||
        parsedProfile.boardId === 'icse') &&
      typeof parsedProfile.classLevel === 'number' &&
      parsedProfile.classLevel >= 1 &&
      parsedProfile.classLevel <= 10
        ? parsedProfile
        : DEFAULT_PROFILE;

    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastActiveDate:
        typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      savedNotes: Array.isArray(parsed.savedNotes) ? parsed.savedNotes : [],
      recentChapters: Array.isArray(parsed.recentChapters)
        ? parsed.recentChapters.slice(0, 10)
        : [],
      studentProfile,
      dailyChallengeState: dailyState,
      goals: Array.isArray(parsed.goals) ? parsed.goals : defaults.goals,
      habits: Array.isArray(parsed.habits) ? parsed.habits : defaults.habits,
      completedGrowthChallenges: Array.isArray(parsed.completedGrowthChallenges)
        ? parsed.completedGrowthChallenges
        : [],
      portfolio:
        parsed.portfolio && typeof parsed.portfolio.virtualCash === 'number'
          ? {
              virtualCash: parsed.portfolio.virtualCash,
              holdings: parsed.portfolio.holdings ?? {},
              trades: Array.isArray(parsed.portfolio.trades)
                ? parsed.portfolio.trades
                : [],
              marketTick:
                typeof parsed.portfolio.marketTick === 'number'
                  ? parsed.portfolio.marketTick
                  : 0,
              realizedPnl:
                typeof parsed.portfolio.realizedPnl === 'number'
                  ? parsed.portfolio.realizedPnl
                  : 0,
            }
          : INITIAL_PORTFOLIO,
      plusWaitlistJoined: Boolean(parsed.plusWaitlistJoined),
    };
  } catch {
    return defaults;
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage read failure
  }
  return 'dark';
}

function withStreakBump(prev: PlatformProgressData, addXp: number): PlatformProgressData {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let nextStreak = prev.streakDays;

  if (prev.lastActiveDate !== today) {
    if (prev.lastActiveDate === yesterday) {
      nextStreak = Math.max(1, prev.streakDays + 1);
    } else {
      nextStreak = 1;
    }
  }

  return {
    ...prev,
    xp: prev.xp + addXp,
    streakDays: nextStreak,
    lastActiveDate: today,
  };
}

interface PlatformProgressContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (next: ThemeMode) => void;
  data: PlatformProgressData;
  level: number;
  xpIntoLevel: number;
  achievements: AchievementBadge[];
  setStudentProfile: (partial: Partial<StudentAcademicProfile>) => void;
  recordStudiedChapter: (entry: Omit<RecentChapterEntry, 'studiedAt'>) => void;
  toggleSavedNote: (noteId: string) => void;
  completeLesson: (lessonId: string, xpReward?: number) => void;
  completeDailyChallenge: (challengeId: string, xpReward: number) => void;
  addGoal: (title: string, category: GoalItem['category']) => void;
  toggleGoal: (goalId: string) => void;
  deleteGoal: (goalId: string) => void;
  addHabit: (title: string) => void;
  toggleHabitToday: (habitId: string) => void;
  deleteHabit: (habitId: string) => void;
  toggleGrowthChallenge: (challengeId: string) => void;
  executeVirtualTrade: (
    type: 'BUY' | 'SELL',
    symbol: string,
    name: string,
    shares: number,
    price: number
  ) => { ok: boolean; error?: string };
  advanceMarketTick: () => void;
  resetVirtualPortfolio: () => void;
  togglePlusWaitlist: () => void;
}

const PlatformProgressContext = createContext<PlatformProgressContextValue | null>(
  null
);

export function PlatformProgressProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PlatformProgressData>(() => loadPlatformData());
  const [theme, setThemeState] = useState<ThemeMode>(() => loadInitialTheme());

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
  }, []);

  const setStudentProfile = useCallback(
    (partial: Partial<StudentAcademicProfile>) => {
      setData((prev) => ({
        ...prev,
        studentProfile: {
          ...prev.studentProfile,
          ...partial,
        },
      }));
    },
    []
  );

  const recordStudiedChapter = useCallback(
    (entry: Omit<RecentChapterEntry, 'studiedAt'>) => {
      const nowLabel = new Date().toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      });
      setData((prev) => {
        const filtered = prev.recentChapters.filter((r) => r.id !== entry.id);
        return {
          ...prev,
          recentChapters: [
            { ...entry, studiedAt: nowLabel },
            ...filtered,
          ].slice(0, 8),
        };
      });
    },
    []
  );

  const toggleSavedNote = useCallback((noteId: string) => {
    setData((prev) => {
      const exists = prev.savedNotes.includes(noteId);
      return {
        ...prev,
        savedNotes: exists
          ? prev.savedNotes.filter((id) => id !== noteId)
          : [noteId, ...prev.savedNotes],
      };
    });
  }, []);

  const completeLesson = useCallback((lessonId: string, xpReward = 15) => {
    setData((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const bumped = withStreakBump(prev, xpReward);
      return {
        ...bumped,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const completeDailyChallenge = useCallback(
    (challengeId: string, xpReward: number) => {
      const today = getTodayKey();
      setData((prev) => {
        const currentIds =
          prev.dailyChallengeState.date === today
            ? prev.dailyChallengeState.completedIds
            : [];
        if (currentIds.includes(challengeId)) return prev;
        const bumped = withStreakBump(prev, xpReward);
        return {
          ...bumped,
          dailyChallengeState: {
            date: today,
            completedIds: [...currentIds, challengeId],
          },
        };
      });
    },
    []
  );

  const addGoal = useCallback((title: string, category: GoalItem['category']) => {
    const clean = title.trim();
    if (!clean) return;
    setData((prev) => ({
      ...prev,
      goals: [
        {
          id: `goal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: clean.slice(0, 140),
          category,
          done: false,
          createdAt: getTodayKey(),
        },
        ...prev.goals,
      ].slice(0, 30),
    }));
  }, []);

  const toggleGoal = useCallback((goalId: string) => {
    setData((prev) => {
      const target = prev.goals.find((g) => g.id === goalId);
      if (!target) return prev;
      const nextDone = !target.done;
      const bumped = nextDone ? withStreakBump(prev, 10) : prev;
      return {
        ...bumped,
        goals: prev.goals.map((g) =>
          g.id === goalId ? { ...g, done: nextDone } : g
        ),
      };
    });
  }, []);

  const deleteGoal = useCallback((goalId: string) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  }, []);

  const addHabit = useCallback((title: string) => {
    const clean = title.trim();
    if (!clean) return;
    setData((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          id: `habit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: clean.slice(0, 100),
          dates: [],
        },
      ].slice(0, 12),
    }));
  }, []);

  const toggleHabitToday = useCallback((habitId: string) => {
    const today = getTodayKey();
    setData((prev) => {
      const target = prev.habits.find((h) => h.id === habitId);
      if (!target) return prev;
      const alreadyDone = target.dates.includes(today);
      const nextDates = alreadyDone
        ? target.dates.filter((d) => d !== today)
        : [...target.dates, today];
      const bumped = !alreadyDone ? withStreakBump(prev, 10) : prev;
      return {
        ...bumped,
        habits: prev.habits.map((h) =>
          h.id === habitId ? { ...h, dates: nextDates } : h
        ),
      };
    });
  }, []);

  const deleteHabit = useCallback((habitId: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  }, []);

  const toggleGrowthChallenge = useCallback((challengeId: string) => {
    setData((prev) => {
      const exists = prev.completedGrowthChallenges.includes(challengeId);
      if (exists) {
        return {
          ...prev,
          completedGrowthChallenges: prev.completedGrowthChallenges.filter(
            (id) => id !== challengeId
          ),
        };
      }
      const bumped = withStreakBump(prev, 25);
      return {
        ...bumped,
        completedGrowthChallenges: [...prev.completedGrowthChallenges, challengeId],
      };
    });
  }, []);

  const executeVirtualTrade = useCallback(
    (
      type: 'BUY' | 'SELL',
      symbol: string,
      name: string,
      shares: number,
      price: number
    ): { ok: boolean; error?: string } => {
      if (!Number.isInteger(shares) || shares <= 0) {
        return { ok: false, error: 'Enter a whole number of shares (1 or more).' };
      }

      const total = Number((shares * price).toFixed(2));
      const currentHolding = data.portfolio.holdings[symbol];

      if (type === 'BUY' && total > data.portfolio.virtualCash) {
        return {
          ok: false,
          error: `Not enough virtual cash. Needed ₹${total.toLocaleString('en-IN')}.`,
        };
      }

      if (type === 'SELL' && (!currentHolding || currentHolding.shares < shares)) {
        return {
          ok: false,
          error: `You only hold ${currentHolding?.shares ?? 0} virtual shares of ${symbol}.`,
        };
      }

      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });

      setData((prev) => {
        const existing = prev.portfolio.holdings[symbol];

        if (type === 'BUY') {
          if (total > prev.portfolio.virtualCash) return prev;

          const prevShares = existing?.shares ?? 0;
          const prevCost = (existing?.avgPrice ?? 0) * prevShares;
          const nextShares = prevShares + shares;
          const nextAvg = Number(((prevCost + total) / nextShares).toFixed(2));

          const bumped = withStreakBump(
            prev,
            prev.portfolio.trades.length === 0 ? 20 : 5
          );

          const buyTrade: VirtualTrade = {
            id: `tr-${Date.now()}`,
            type: 'BUY',
            symbol,
            name,
            shares,
            price,
            total,
            tick: prev.portfolio.marketTick,
            timestamp,
          };

          return {
            ...bumped,
            portfolio: {
              ...prev.portfolio,
              virtualCash: Number((prev.portfolio.virtualCash - total).toFixed(2)),
              holdings: {
                ...prev.portfolio.holdings,
                [symbol]: {
                  symbol,
                  name,
                  shares: nextShares,
                  avgPrice: nextAvg,
                },
              },
              trades: [buyTrade, ...prev.portfolio.trades].slice(0, 30),
            },
          };
        } else {
          if (!existing || existing.shares < shares) return prev;

          const remainingShares = existing.shares - shares;
          const nextHoldings = { ...prev.portfolio.holdings };
          if (remainingShares === 0) {
            delete nextHoldings[symbol];
          } else {
            nextHoldings[symbol] = {
              ...existing,
              shares: remainingShares,
            };
          }

          const tradePnl = Number(((price - existing.avgPrice) * shares).toFixed(2));
          const bumped = withStreakBump(prev, 5);

          const sellTrade: VirtualTrade = {
            id: `tr-${Date.now()}`,
            type: 'SELL',
            symbol,
            name,
            shares,
            price,
            total,
            tick: prev.portfolio.marketTick,
            timestamp,
          };

          return {
            ...bumped,
            portfolio: {
              ...prev.portfolio,
              virtualCash: Number((prev.portfolio.virtualCash + total).toFixed(2)),
              realizedPnl: Number((prev.portfolio.realizedPnl + tradePnl).toFixed(2)),
              holdings: nextHoldings,
              trades: [sellTrade, ...prev.portfolio.trades].slice(0, 30),
            },
          };
        }
      });

      return { ok: true };
    },
    [data.portfolio.holdings, data.portfolio.virtualCash]
  );

  const advanceMarketTick = useCallback(() => {
    setData((prev) => ({
      ...prev,
      portfolio: {
        ...prev.portfolio,
        marketTick: prev.portfolio.marketTick + 1,
      },
    }));
  }, []);

  const resetVirtualPortfolio = useCallback(() => {
    setData((prev) => ({
      ...prev,
      portfolio: INITIAL_PORTFOLIO,
    }));
  }, []);

  const togglePlusWaitlist = useCallback(() => {
    setData((prev) => ({
      ...prev,
      plusWaitlistJoined: !prev.plusWaitlistJoined,
    }));
  }, []);

  const level = Math.floor(data.xp / 100) + 1;
  const xpIntoLevel = data.xp % 100;

  const achievements: AchievementBadge[] = useMemo(() => {
    const completedLessonsCount = data.completedLessons.length;
    const dailyCount = data.dailyChallengeState.completedIds.length;
    const hasFinLesson = data.completedLessons.some((id) => id.startsWith('fin-'));
    const hasLifeLesson = data.completedLessons.some((id) => id.startsWith('life-'));
    const hasTechLesson = data.completedLessons.some((id) => id.startsWith('tech-'));
    const eduChaptersCount = data.completedLessons.filter(
      (id) => id.startsWith('edu-') || id.startsWith('cur-')
    ).length;
    const examPrepCount = data.completedLessons.filter((id) =>
      id.startsWith('prep-')
    ).length;
    const completedGoalsCount = data.goals.filter((g) => g.done).length;

    return [
      {
        id: 'ach-first-step',
        title: 'First Spark',
        description: 'Complete your first lesson or daily challenge on EduSpark.',
        category: 'Education',
        unlocked: completedLessonsCount >= 1 || data.xp >= 15,
      },
      {
        id: 'ach-daily-sweep',
        title: 'All-Rounder Day',
        description: 'Finish 4+ Daily Challenges in a single day.',
        category: 'Streak',
        unlocked: dailyCount >= 4,
      },
      {
        id: 'ach-market-learner',
        title: 'Virtual Investor',
        description: 'Complete a Money Matters lesson and place a virtual stock trade.',
        category: 'Money',
        unlocked: hasFinLesson && data.portfolio.trades.length >= 1,
      },
      {
        id: 'ach-life-resilience',
        title: 'Steady Mindset',
        description: 'Complete a Life Skills lesson and finish 2 personal goals.',
        category: 'Life',
        unlocked: hasLifeLesson && completedGoalsCount >= 2,
      },
      {
        id: 'ach-tech-builder',
        title: 'Future Builder',
        description: 'Complete at least 2 Technology & Future Skills modules.',
        category: 'Tech',
        unlocked:
          data.completedLessons.filter((id) => id.startsWith('tech-')).length >= 2 ||
          (hasTechLesson && data.xp >= 100),
      },
      {
        id: 'ach-chapter-scholar',
        title: 'Chapter Scholar',
        description: 'Mark 3 chapter notes studied or save 2 notes in the Education Hub.',
        category: 'Education',
        unlocked: eduChaptersCount >= 3 || data.savedNotes.length >= 2,
      },
      {
        id: 'ach-streak-3',
        title: 'Consistency Builder',
        description: 'Maintain a 3-day learning streak or reach 200 XP.',
        category: 'Streak',
        unlocked: data.streakDays >= 3 || data.xp >= 200,
      },
      {
        id: 'ach-exam-planner',
        title: 'Board Exam Planner',
        description: 'Review at least 2 Exam Preparation milestones.',
        category: 'Education',
        unlocked: examPrepCount >= 2,
      },
    ];
  }, [data]);

  return (
    <PlatformProgressContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        data,
        level,
        xpIntoLevel,
        achievements,
        setStudentProfile,
        recordStudiedChapter,
        toggleSavedNote,
        completeLesson,
        completeDailyChallenge,
        addGoal,
        toggleGoal,
        deleteGoal,
        addHabit,
        toggleHabitToday,
        deleteHabit,
        toggleGrowthChallenge,
        executeVirtualTrade,
        advanceMarketTick,
        resetVirtualPortfolio,
        togglePlusWaitlist,
      }}
    >
      {children}
    </PlatformProgressContext.Provider>
  );
}

export function usePlatformProgress() {
  const ctx = useContext(PlatformProgressContext);
  if (!ctx) {
    throw new Error('usePlatformProgress must be used inside PlatformProgressProvider');
  }
  return ctx;
}
