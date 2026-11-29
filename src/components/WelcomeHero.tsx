import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, MessageSquare } from 'lucide-react';
import { HeroConceptLab } from './HeroConceptLab';

interface WelcomeHeroProps {
  onGetStarted: () => void;
  onOpenAiCompanion: () => void;
}

export function WelcomeHero({
  onGetStarted,
  onOpenAiCompanion,
}: WelcomeHeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-teal-50/40 to-sky-50 dark:from-[#070d1d] dark:via-[#0e1730] dark:to-[#172856] text-slate-900 dark:text-white border-b border-slate-200 dark:border-white/10 transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Welcome Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          {/* Brand Logo + Tagline */}
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-11 h-11 rounded-xl bg-teal-600/10 dark:bg-[#65e6c4]/15 border border-teal-600/25 dark:border-[#65e6c4]/35 text-teal-700 dark:text-[#65e6c4] inline-flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </span>
            <div>
              <div className="font-display text-lg font-bold text-slate-900 dark:text-white leading-tight">
                EduSpark
              </div>
              <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                Learn Smarter. Grow Better. Build Your Future.
              </div>
            </div>
          </div>

          <h1
            className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-balance leading-[1.06] mb-4"
            style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.6rem)' }}
          >
            Learn Without Limits
          </h1>

          {/* Preserved Motivational Lines */}
          <div className="space-y-1.5 mb-5">
            <p className="font-display text-lg sm:text-xl font-semibold text-teal-700 dark:text-[#65e6c4]">
              Your Future Starts With Education.
            </p>
            <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100">
              Learn smarter. Practice better. Achieve more.
            </p>
          </div>

          {/* Welcome Message */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-7">
            India’s all-in-one student platform for Classes 1–10 across CBSE, CISCE/ICSE,
            and State Boards (AP SSC, Telangana SSC, and all states). Master school
            chapters, Money Matters, Life Skills, and Future Tech alongside{' '}
            <strong className="text-slate-900 dark:text-white">
              EduSpark AI – Your Smart Learning Companion
            </strong>{' '}
            via voice, text, and textbook image upload in English, తెలుగు, and हिन्दी.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <button
              type="button"
              onClick={onGetStarted}
              className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenAiCompanion}
              className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
              Ask EduSpark AI
            </button>
          </div>

          {/* Clean Unboxed Footer Line inside Hero */}
          <div className="pt-5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
            <span className="text-slate-900 dark:text-white font-semibold">
              Learn Today. Lead Tomorrow.
            </span>
            <span aria-hidden="true">·</span>
            <span>Classes 1–10</span>
            <span aria-hidden="true">·</span>
            <span>All Indian Boards</span>
            <span aria-hidden="true">·</span>
            <span>Voice &amp; Vision AI</span>
          </div>
        </motion.div>

        {/* Right Interactive Concept Lab */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <HeroConceptLab />
        </motion.div>
      </div>
    </section>
  );
}
