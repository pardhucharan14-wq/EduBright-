import { useState, type FormEvent } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Compass,
  Flame,
  HeartHandshake,
  Plus,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import {
  LEADERSHIP_MODULES,
  LIFE_SKILL_LESSONS,
  SELF_IMPROVEMENT_CHALLENGES,
} from '../data/lifeAndGrowthData';
import {
  getTodayKey,
  usePlatformProgress,
  type GoalItem,
} from '../context/PlatformProgressContext';
import { AILifeAssistantSection } from './AILifeAssistantSection';

type LifeGrowthTab = 'life-skills' | 'ai-assistant' | 'personal-dev';

function getLast7Days(): { key: string; label: string }[] {
  const days: { key: string; label: string }[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    days.push({
      key: `${y}-${m}-${day}`,
      label: d.toLocaleDateString(undefined, { weekday: 'narrow' }),
    });
  }
  return days;
}

export function LifeAndGrowthSection() {
  const [activeTab, setActiveTab] = useState<LifeGrowthTab>('life-skills');
  const [selectedLifeId, setSelectedLifeId] = useState<string>(LIFE_SKILL_LESSONS[0].id);
  const [assistantSituation, setAssistantSituation] = useState<{
    id: number;
    text: string;
  } | null>(null);

  // Personal Development form state
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<GoalItem['category']>('Study');
  const [newHabitTitle, setNewHabitTitle] = useState('');

  const {
    data,
    completeLesson,
    addGoal,
    toggleGoal,
    deleteGoal,
    addHabit,
    toggleHabitToday,
    deleteHabit,
    toggleGrowthChallenge,
  } = usePlatformProgress();

  const today = getTodayKey();
  const last7Days = getLast7Days();
  const selectedLesson =
    LIFE_SKILL_LESSONS.find((l) => l.id === selectedLifeId) ?? LIFE_SKILL_LESSONS[0];

  const completedLifeCount = LIFE_SKILL_LESSONS.filter((l) =>
    data.completedLessons.includes(l.id)
  ).length;
  const completedGoalsCount = data.goals.filter((g) => g.done).length;

  const handleAddGoal = (e: FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTitle, newGoalCategory);
    setNewGoalTitle('');
  };

  const handleAddHabit = (e: FormEvent) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;
    addHabit(newHabitTitle);
    setNewHabitTitle('');
  };

  return (
    <div className="bg-slate-50 dark:bg-[#070d1d] transition-colors">
      {/* Header */}
      <section className="pt-10 pb-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e1730] dark:to-[#070d1d] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
                Mindset, Support, Goals &amp; Positive Habits
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Life Skills &amp; Growth
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Build emotional resilience, talk through everyday challenges responsibly
                with our AI Life Assistant, set clear goals, and grow positive daily habits.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-mono tabular-nums text-slate-600 dark:text-slate-300">
              <span>
                {completedLifeCount}/{LIFE_SKILL_LESSONS.length} Life Lessons
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="text-teal-700 dark:text-[#65e6c4] font-semibold">
                {completedGoalsCount}/{data.goals.length} Goals Done
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Life Skills and Personal Development tabs"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {[
              {
                id: 'life-skills' as const,
                label: `Life Skills (${LIFE_SKILL_LESSONS.length} Topics)`,
                icon: Compass,
              },
              {
                id: 'ai-assistant' as const,
                label: 'AI Life Assistant',
                icon: HeartHandshake,
              },
              {
                id: 'personal-dev' as const,
                label: 'Goals, Habits & Leadership',
                icon: Target,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                      : 'bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-teal-600/40 dark:hover:border-white/25'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* TAB 1: Life Skills Lessons (11 Topics) */}
      {activeTab === 'life-skills' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {LIFE_SKILL_LESSONS.map((lesson, idx) => {
                const isSelected = lesson.id === selectedLesson.id;
                const isDone = data.completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLifeId(lesson.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-teal-50 dark:bg-[#132043] border-teal-600 dark:border-[#65e6c4] text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-[#0e1730] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-teal-600/40 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4] mb-0.5">
                        {String(idx + 1).padStart(2, '0')} · {lesson.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {lesson.focus}
                      </div>
                    </div>
                    {isDone && (
                      <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 sm:p-8 space-y-6">
              <div>
                <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                  {selectedLesson.focus}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {selectedLesson.title}
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Real Student Scenario
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedLesson.scenario}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Practical 3-Step Framework
                </h3>
                <ol className="space-y-2.5">
                  {selectedLesson.actionSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="w-6 h-6 rounded-lg bg-teal-600/10 dark:bg-[#65e6c4]/15 text-teal-700 dark:text-[#65e6c4] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-teal-700 dark:text-[#65e6c4]">
                  Self-Reflection:{' '}
                </span>
                {selectedLesson.reflectionPrompt}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={data.completedLessons.includes(selectedLesson.id)}
                  onClick={() => completeLesson(selectedLesson.id, 15)}
                  className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    data.completedLessons.includes(selectedLesson.id)
                      ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                      : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {data.completedLessons.includes(selectedLesson.id)
                    ? 'Lesson Completed'
                    : 'Mark Learned (+15 XP)'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAssistantSituation({
                      id: Date.now(),
                      text: selectedLesson.assistantStarter,
                    });
                    setActiveTab('ai-assistant');
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                  Discuss with AI Life Assistant
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: AI Life Assistant */}
      {activeTab === 'ai-assistant' && (
        <section className="py-12 sm:py-16">
          <AILifeAssistantSection externalSituation={assistantSituation} />
        </section>
      )}

      {/* TAB 3: Personal Development (Daily Goals, Habit Tracker, Leadership, Self-Improvement) */}
      {activeTab === 'personal-dev' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            {/* Preserved Motivation Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-teal-50 to-sky-50 dark:from-[#132043] dark:to-[#0e1730] border border-teal-200 dark:border-white/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                  Daily Motivation &amp; Focus
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Your Future Starts With Education.
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
                  Learn smarter. Practice better. Achieve more. · Learn Today. Lead Tomorrow.
                </p>
              </div>
              <div className="flex items-center gap-5 font-mono tabular-nums shrink-0">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Daily Streak</div>
                  <div className="text-2xl font-bold text-teal-700 dark:text-[#65e6c4] flex items-center gap-1.5">
                    <Flame className="w-5 h-5" />
                    <span>{data.streakDays}d</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Goals Completed
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {completedGoalsCount}/{data.goals.length}
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Goals & Habit Tracking Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Daily Goals */}
              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Daily Goals
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Keep 2–4 realistic goals per day (+10 XP each when completed).
                  </p>
                </div>

                <form onSubmit={handleAddGoal} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newGoalTitle}
                    onChange={(e) => setNewGoalTitle(e.target.value)}
                    placeholder="Add a clear goal for today..."
                    aria-label="New daily goal"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none"
                  />
                  <select
                    value={newGoalCategory}
                    onChange={(e) =>
                      setNewGoalCategory(e.target.value as GoalItem['category'])
                    }
                    aria-label="Goal category"
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none"
                  >
                    <option value="Study">Study</option>
                    <option value="Finance">Finance</option>
                    <option value="Health">Health</option>
                    <option value="Skill">Skill</option>
                  </select>
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </form>

                <div className="space-y-2.5">
                  {data.goals.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400 py-2">
                      No daily goals yet—add one above to start tracking.
                    </p>
                  ) : (
                    data.goals.map((goal) => (
                      <div
                        key={goal.id}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => toggleGoal(goal.id)}
                          className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer"
                        >
                          <span
                            className={`w-6 h-6 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors ${
                              goal.done
                                ? 'bg-teal-600 border-teal-600 text-white dark:bg-[#65e6c4] dark:border-[#65e6c4] dark:text-[#070d1d]'
                                : 'border-slate-300 dark:border-white/25 text-transparent'
                            }`}
                          >
                            <Check className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-medium ${
                                goal.done
                                  ? 'line-through text-slate-400'
                                  : 'text-slate-900 dark:text-white'
                              }`}
                            >
                              {goal.title}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {goal.category}
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGoal(goal.id)}
                          aria-label={`Delete goal ${goal.title}`}
                          className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-red-500 dark:hover:text-red-300 hover:bg-slate-200 dark:hover:bg-white/5 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Habit Tracking (7-Day Grid) */}
              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    7-Day Habit Tracker
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Check off today’s positive habits (+10 XP) to build consistency.
                  </p>
                </div>

                <form onSubmit={handleAddHabit} className="flex gap-2">
                  <input
                    type="text"
                    value={newHabitTitle}
                    onChange={(e) => setNewHabitTitle(e.target.value)}
                    placeholder="Add a daily habit (e.g., 15 min reading)..."
                    aria-label="New daily habit"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/15 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </form>

                <div className="space-y-3">
                  {data.habits.map((habit) => {
                    const doneToday = habit.dates.includes(today);
                    return (
                      <div
                        key={habit.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {habit.title}
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleHabitToday(habit.id)}
                              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                doneToday
                                  ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                                  : 'bg-white dark:bg-white/10 border border-slate-300 dark:border-transparent text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/15'
                              }`}
                            >
                              {doneToday ? 'Done Today' : 'Check Today'}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteHabit(habit.id)}
                              aria-label={`Remove habit ${habit.title}`}
                              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-red-500 dark:hover:text-red-300 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-1.5 pt-1">
                          {last7Days.map((day) => {
                            const checked = habit.dates.includes(day.key);
                            return (
                              <div
                                key={day.key}
                                className="flex-1 flex flex-col items-center gap-1"
                              >
                                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                                  {day.label}
                                </span>
                                <span
                                  className={`w-full h-2 rounded-full ${
                                    checked
                                      ? 'bg-teal-600 dark:bg-[#65e6c4]'
                                      : 'bg-slate-200 dark:bg-white/10'
                                  }`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Leadership Skills & Self-Improvement Challenges */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Leadership Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {LEADERSHIP_MODULES.map((mod) => {
                    const done = data.completedLessons.includes(mod.id);
                    return (
                      <div
                        key={mod.id}
                        className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 flex flex-col justify-between gap-4"
                      >
                        <div>
                          <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                            Leadership Principle
                          </div>
                          <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                            {mod.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                            {mod.summary}
                          </p>
                          <div className="text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-[#070d1d] p-3 rounded-xl border border-slate-200 dark:border-white/10">
                            <span className="font-semibold text-slate-900 dark:text-white">
                              Action:{' '}
                            </span>
                            {mod.actionPoint}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={done}
                          onClick={() => completeLesson(mod.id, 15)}
                          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                            done
                              ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                              : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                          }`}
                        >
                          <Award className="w-3.5 h-3.5" />
                          {done ? 'Practiced' : 'Practice Skill (+15 XP)'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Self-Improvement Challenges
                </h3>
                <div className="space-y-4">
                  {SELF_IMPROVEMENT_CHALLENGES.map((ch) => {
                    const joined = data.completedGrowthChallenges.includes(ch.id);
                    return (
                      <div
                        key={ch.id}
                        className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4]">
                            {ch.duration} · +{ch.xpReward} XP
                          </div>
                          <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {ch.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {ch.description}
                          </p>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            Daily Rule: {ch.dailyRule}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleGrowthChallenge(ch.id)}
                          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                            joined
                              ? 'bg-teal-50 dark:bg-white/10 text-teal-700 dark:text-[#65e6c4] border border-teal-500/40 dark:border-[#65e6c4]/40'
                              : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          {joined ? 'Completed / Active' : 'Accept Challenge'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
