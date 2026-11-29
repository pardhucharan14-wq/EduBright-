import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, Sparkles, Trophy, Zap } from 'lucide-react';
import { getTodaysChallenges } from '../data/techAndChallengesData';
import { usePlatformProgress } from '../context/PlatformProgressContext';

export function DailyChallengesSection() {
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const { data, level, xpIntoLevel, achievements, completeDailyChallenge } =
    usePlatformProgress();

  const todaysChallenges = useMemo(() => getTodaysChallenges(), []);
  const completedTodayIds = data.dailyChallengeState.completedIds;
  const completedTodayCount = todaysChallenges.filter((c) =>
    completedTodayIds.includes(c.id)
  ).length;

  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="bg-slate-50 dark:bg-[#070d1d] transition-colors">
      <section className="pt-10 pb-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e1730] dark:to-[#070d1d] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
              Daily Action Quests, Facts, Streaks &amp; Badges
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Daily Challenges
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
              Complete today’s five bite-sized challenges—Daily Learning Task, General
              Knowledge, Science Fact, Maths Thinking Challenge, and Vocabulary
              Challenge—to earn XP, build your streak, and unlock badges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono tabular-nums text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 text-teal-700 dark:text-[#65e6c4] font-bold">
              <Zap className="w-4 h-4" />
              Level {level} · {data.xp} XP
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-300 font-bold">
              <Flame className="w-4 h-4" />
              {data.streakDays}d Streak
            </span>
            <span className="text-slate-700 dark:text-slate-300 font-semibold">
              {completedTodayCount} / {todaysChallenges.length} Done Today
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          {/* XP Level Progress Bar */}
          <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-slate-900 dark:text-white font-semibold">
                  Level {level} Progress
                </span>
                <span className="text-teal-700 dark:text-[#65e6c4] font-semibold">
                  {xpIntoLevel} / 100 XP to next level
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-teal-600 dark:bg-[#65e6c4] transition-all duration-300"
                  style={{ width: `${xpIntoLevel}%` }}
                />
              </div>
            </div>
            <div className="font-mono tabular-nums text-xs sm:text-sm text-slate-600 dark:text-slate-300 shrink-0">
              {unlockedAchievements} / {achievements.length} Achievements Unlocked
            </div>
          </div>

          {/* 5 Daily Challenges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {todaysChallenges.map((ch) => {
              const isCompleted = completedTodayIds.includes(ch.id);

              return (
                <article
                  key={ch.id}
                  className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-teal-700 dark:text-[#65e6c4]">
                        {ch.domain} · +{ch.xpReward} XP
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-teal-700 dark:text-[#65e6c4] font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          Completed Today
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {ch.title}
                    </h2>

                    <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                      {ch.taskDescription}
                    </p>

                    {ch.highlightBox && (
                      <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-[#132043] border border-teal-200 dark:border-[#65e6c4]/30 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0 mt-0.5" />
                        <span>{ch.highlightBox}</span>
                      </div>
                    )}

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 space-y-2">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Action Steps
                      </div>
                      <ul className="space-y-1.5">
                        {ch.actionSteps.map((step, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2 leading-relaxed"
                          >
                            <span className="text-teal-700 dark:text-[#65e6c4] font-mono font-bold mt-0.5">
                              0{idx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <label
                        htmlFor={`note-${ch.id}`}
                        className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5"
                      >
                        Quick Reflection (Optional)
                      </label>
                      <input
                        id={`note-${ch.id}`}
                        type="text"
                        value={notesById[ch.id] ?? ''}
                        onChange={(e) =>
                          setNotesById((prev) => ({ ...prev, [ch.id]: e.target.value }))
                        }
                        placeholder={ch.takeawayPrompt}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-300 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isCompleted}
                    onClick={() => completeDailyChallenge(ch.id, ch.xpReward)}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isCompleted
                        ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                        : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {isCompleted
                      ? 'Daily Challenge Completed'
                      : `Complete Daily Challenge (+${ch.xpReward} XP)`}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Achievements Gallery */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-teal-700 dark:text-[#65e6c4]" />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Achievement Badges
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    ach.unlocked
                      ? 'bg-teal-50 dark:bg-[#132043] border-teal-500/50 dark:border-[#65e6c4]/50'
                      : 'bg-white dark:bg-[#0e1730] border-slate-200 dark:border-white/10 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-teal-700 dark:text-[#65e6c4]">
                      {ach.category}
                    </span>
                    <Award
                      className={`w-4 h-4 ${
                        ach.unlocked
                          ? 'text-teal-700 dark:text-[#65e6c4]'
                          : 'text-slate-400 dark:text-slate-600'
                      }`}
                    />
                  </div>
                  <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {ach.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ach.description}
                  </p>
                  <div className="text-xs font-mono pt-1 text-slate-500 dark:text-slate-400">
                    {ach.unlocked ? 'Unlocked' : 'Locked'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
