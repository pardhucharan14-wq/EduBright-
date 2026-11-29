import { useState } from 'react';
import { CheckCircle2, Cpu, Lightbulb, ShieldCheck } from 'lucide-react';
import { FUTURE_TECH_MODULES } from '../data/techAndChallengesData';
import { usePlatformProgress } from '../context/PlatformProgressContext';

export function FutureTechSection() {
  const [selectedId, setSelectedId] = useState<string>(FUTURE_TECH_MODULES[0].id);

  const { data, completeLesson } = usePlatformProgress();

  const activeModule =
    FUTURE_TECH_MODULES.find((m) => m.id === selectedId) ?? FUTURE_TECH_MODULES[0];
  const completedCount = FUTURE_TECH_MODULES.filter((m) =>
    data.completedLessons.includes(m.id)
  ).length;

  const isLessonDone = data.completedLessons.includes(activeModule.id);

  return (
    <div className="bg-slate-50 dark:bg-[#070d1d] transition-colors">
      <section className="pt-10 pb-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e1730] dark:to-[#070d1d] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
                Modern Digital, Computing &amp; Career Skills
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Technology &amp; Future Skills
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Explore Artificial Intelligence, Coding, Computer Basics, Digital Skills,
                Cybersecurity Awareness, Entrepreneurship, Digital Marketing, Business
                Basics, and Innovation through hands-on labs.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-mono tabular-nums text-teal-700 dark:text-[#65e6c4] font-semibold">
              {completedCount} / {FUTURE_TECH_MODULES.length} Skills Completed
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 9 Tech Cards Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {FUTURE_TECH_MODULES.map((mod, idx) => {
              const isSelected = mod.id === activeModule.id;
              const done = data.completedLessons.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedId(mod.id)}
                  className={`w-full min-h-[56px] text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50 dark:bg-[#132043] border-teal-600 dark:border-[#65e6c4] text-slate-900 dark:text-white'
                      : 'bg-white dark:bg-[#0e1730] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-teal-600/40 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4] mb-0.5">
                      {String(idx + 1).padStart(2, '0')} · {mod.category}
                    </div>
                    <div className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                      {mod.title}
                    </div>
                  </div>
                  {done && (
                    <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Module Stage + Hands-On Practice Lab */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                  {activeModule.category}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {activeModule.title}
                </h2>
              </div>
              <span className="w-10 h-10 rounded-xl bg-teal-600/10 dark:bg-[#65e6c4]/15 border border-teal-600/25 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] inline-flex items-center justify-center shrink-0">
                {activeModule.id === 'tech-cybersecurity' ? (
                  <ShieldCheck className="w-5 h-5" />
                ) : (
                  <Cpu className="w-5 h-5" />
                )}
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeModule.summary}
            </p>

            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Core Principles
              </h3>
              <ul className="space-y-2">
                {activeModule.coreConcepts.map((c, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5 leading-relaxed"
                  >
                    <span className="text-teal-700 dark:text-[#65e6c4] font-mono font-bold mt-0.5">
                      •
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hands-On Practice Lab */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>Hands-On Practice Lab · {activeModule.practicalActivity.title}</span>
              </div>

              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                {activeModule.practicalActivity.prompt}
              </p>

              <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-[#0e1730] border border-teal-200 dark:border-[#65e6c4]/25 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <span className="font-semibold text-teal-700 dark:text-[#65e6c4] block mb-1">
                  Worked Example
                </span>
                <span>{activeModule.practicalActivity.workedExample}</span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  3-Step Try-It Guide
                </div>
                <ol className="space-y-2">
                  {activeModule.practicalActivity.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-teal-700 dark:text-[#65e6c4] mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={isLessonDone}
                onClick={() => completeLesson(activeModule.id, 20)}
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  isLessonDone
                    ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                    : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isLessonDone ? 'Module Completed' : 'Complete Module (+20 XP)'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
