import { useState } from 'react';
import {
  PlatformProgressProvider,
  usePlatformProgress,
} from './context/PlatformProgressContext';
import { Navbar, type PlatformPillar } from './components/Navbar';
import { WorkspaceBar } from './components/WorkspaceBar';
import { WelcomeHero } from './components/WelcomeHero';
import { PlatformDivisionsOverview } from './components/PlatformDivisionsOverview';
import { EducationHubSection, type EducationTab } from './components/EducationHubSection';
import { MoneyFinanceSection } from './components/MoneyFinanceSection';
import { LifeAndGrowthSection } from './components/LifeAndGrowthSection';
import { FutureTechSection } from './components/FutureTechSection';
import { DailyChallengesSection } from './components/DailyChallengesSection';
import { StudentDashboardSection } from './components/StudentDashboardSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import type { GlobalSearchResult } from './data/indiaCurriculum';
import type {
  ExternalTutorPrompt,
  TutorSubject,
} from './components/EduSparkAIProSection';

function EduSparkShell() {
  const [activePillar, setActivePillar] = useState<PlatformPillar>('overview');
  const [educationTab, setEducationTab] = useState<EducationTab>('subjects');
  const [tutorPrompt, setTutorPrompt] = useState<ExternalTutorPrompt | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const { setStudentProfile } = usePlatformProgress();

  const selectPillar = (pillar: PlatformPillar) => {
    setActivePillar(pillar);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAiCompanion = () => {
    setEducationTab('ai-tutor');
    setActivePillar('education');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapterNotes = () => {
    setEducationTab('notes');
    setActivePillar('education');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setEducationTab('subjects');
    setActivePillar('education');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskTutor = (subject: TutorSubject, prompt: string) => {
    setTutorPrompt({
      id: Date.now(),
      subject,
      prompt,
    });
    setEducationTab('ai-tutor');
    setActivePillar('education');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (result: GlobalSearchResult) => {
    if (result.stateId) {
      setStudentProfile({ stateId: result.stateId, boardId: 'state' });
    }
    if (result.lessonId) {
      setSelectedLessonId(result.lessonId);
    }
    if (result.targetPillar === 'education') {
      setEducationTab(result.lessonId ? 'subjects' : result.educationTab ?? 'subjects');
    }
    setActivePillar(result.targetPillar);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToFeedback = () => {
    setActivePillar('overview');
    setTimeout(() => {
      document.getElementById('feedback')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#070d1d] text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activePillar={activePillar}
        onSelectPillar={selectPillar}
        onJumpToFeedback={handleJumpToFeedback}
      />

      <WorkspaceBar
        onSelectSearchResult={handleSelectSearchResult}
        onNavigatePillar={selectPillar}
      />

      {/* Quick Division Bar when browsing sub-sections */}
      {activePillar !== 'overview' && (
        <div className="bg-slate-100 dark:bg-[#0a1226] border-b border-slate-200 dark:border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto text-xs">
            {[
              { id: 'overview' as const, label: 'Home Overview' },
              { id: 'education' as const, label: 'Education Hub' },
              { id: 'challenges' as const, label: 'Daily Challenges' },
              { id: 'money' as const, label: 'Money Matters' },
              { id: 'life' as const, label: 'Life Skills & AI' },
              { id: 'tech' as const, label: 'Future Tech' },
              { id: 'dashboard' as const, label: 'Student Dashboard' },
            ].map((item) => {
              const isCurrent = activePillar === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectPillar(item.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <main className="flex-1">
        {activePillar === 'overview' && (
          <>
            <WelcomeHero
              onGetStarted={() => {
                setEducationTab('subjects');
                selectPillar('education');
              }}
              onOpenAiCompanion={handleOpenAiCompanion}
            />
            <PlatformDivisionsOverview
              onSelectPillar={selectPillar}
              onOpenAiCompanion={handleOpenAiCompanion}
              onOpenChapterNotes={handleOpenChapterNotes}
            />
            <FeedbackSection />
          </>
        )}

        {activePillar === 'education' && (
          <EducationHubSection
            initialTab={educationTab}
            externalPrompt={tutorPrompt}
            initialSelectedLessonId={selectedLessonId}
            onAskTutor={handleAskTutor}
          />
        )}

        {activePillar === 'money' && <MoneyFinanceSection />}

        {activePillar === 'life' && <LifeAndGrowthSection />}

        {activePillar === 'tech' && <FutureTechSection />}

        {activePillar === 'challenges' && <DailyChallengesSection />}

        {activePillar === 'dashboard' && (
          <StudentDashboardSection
            onNavigatePillar={selectPillar}
            onOpenLesson={handleOpenLesson}
          />
        )}
      </main>

      <Footer
        onSelectPillar={selectPillar}
        onJumpToFeedback={handleJumpToFeedback}
      />
    </div>
  );
}

export default function App() {
  return (
    <PlatformProgressProvider>
      <EduSparkShell />
    </PlatformProgressProvider>
  );
}
