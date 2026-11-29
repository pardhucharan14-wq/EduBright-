import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Info,
  Lightbulb,
  MapPin,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { SCHOOL_SUBJECTS, type SubjectId } from '../data/subjects';
import { CHAPTER_NOTES, EXAM_PREP_TIPS } from '../data/educationContent';
import {
  CLASS_LEVELS,
  CURRICULUM_LESSONS,
  EDUCATION_BOARDS,
  INDIAN_STATES,
  getBoardDisplayName,
  type BoardTypeId,
} from '../data/indiaCurriculum';
import { usePlatformProgress } from '../context/PlatformProgressContext';
import {
  EduSparkAIProSection,
  type ExternalTutorPrompt,
  type TutorSubject,
} from './EduSparkAIProSection';

export type EducationTab = 'subjects' | 'ai-tutor' | 'notes' | 'exam-prep';

interface EducationHubSectionProps {
  initialTab?: EducationTab;
  externalPrompt?: ExternalTutorPrompt | null;
  initialSelectedLessonId?: string | null;
  onAskTutor: (subject: TutorSubject, prompt: string) => void;
}

export function EducationHubSection({
  initialTab = 'subjects',
  externalPrompt,
  initialSelectedLessonId,
  onAskTutor,
}: EducationHubSectionProps) {
  const [activeTab, setActiveTab] = useState<EducationTab>(initialTab);
  const [notesSubjectFilter, setNotesSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const {
    data,
    setStudentProfile,
    completeLesson,
    recordStudiedChapter,
    toggleSavedNote,
  } = usePlatformProgress();

  const selectedState =
    INDIAN_STATES.find((s) => s.id === data.studentProfile.stateId) ??
    INDIAN_STATES[0];
  const selectedClass =
    CLASS_LEVELS.find((c) => c.classNum === data.studentProfile.classLevel) ??
    CLASS_LEVELS[9];

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    selectedClass.subjects[0].id
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialSelectedLessonId || CURRICULUM_LESSONS[0].id
  );

  // Sync tab if external initialTab changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (externalPrompt) {
      setActiveTab('ai-tutor');
    }
  }, [externalPrompt]);

  // If jumped to a specific lesson via Global Search or Saved Notes
  useEffect(() => {
    if (!initialSelectedLessonId) return;
    const match = CURRICULUM_LESSONS.find((l) => l.id === initialSelectedLessonId);
    if (match) {
      setSelectedLessonId(match.id);
      setSelectedSubjectId(match.subjectId);
      if (!match.classLevels.includes(data.studentProfile.classLevel)) {
        setStudentProfile({ classLevel: match.classLevels[match.classLevels.length - 1] });
      }
    }
  }, [initialSelectedLessonId, data.studentProfile.classLevel, setStudentProfile]);

  // Ensure selected subject exists for current class
  useEffect(() => {
    const valid = selectedClass.subjects.some((s) => s.id === selectedSubjectId);
    if (!valid && selectedClass.subjects.length > 0) {
      setSelectedSubjectId(selectedClass.subjects[0].id);
    }
  }, [selectedClass, selectedSubjectId]);

  const matchingChapters = useMemo(() => {
    return CURRICULUM_LESSONS.filter(
      (lesson) =>
        lesson.classLevels.includes(selectedClass.classNum) &&
        lesson.subjectId === selectedSubjectId
    );
  }, [selectedClass.classNum, selectedSubjectId]);

  useEffect(() => {
    if (
      matchingChapters.length > 0 &&
      !matchingChapters.some((c) => c.id === selectedLessonId)
    ) {
      setSelectedLessonId(matchingChapters[0].id);
    }
  }, [matchingChapters, selectedLessonId]);

  const activeSubjectMeta =
    selectedClass.subjects.find((s) => s.id === selectedSubjectId) ??
    selectedClass.subjects[0];

  const activeLesson =
    matchingChapters.find((c) => c.id === selectedLessonId) ??
    matchingChapters[0] ??
    null;

  const currentBoardLabel = getBoardDisplayName(
    selectedState.id,
    data.studentProfile.boardId
  );

  // Filter curriculum lessons + Class 10 notes for Chapter-Wise Notes tab
  const filteredCuratedLessons = useMemo(() => {
    return CURRICULUM_LESSONS.filter((lesson) => {
      if (showSavedOnly && !data.savedNotes.includes(lesson.id)) return false;
      if (notesSubjectFilter !== 'all' && lesson.subjectId !== notesSubjectFilter) {
        return false;
      }
      return true;
    });
  }, [notesSubjectFilter, showSavedOnly, data.savedNotes]);

  const completedChaptersCount = CURRICULUM_LESSONS.filter((l) =>
    data.completedLessons.includes(l.id)
  ).length;
  const reviewedPrepCount = EXAM_PREP_TIPS.filter((t) =>
    data.completedLessons.includes(t.id)
  ).length;

  const handleMarkLessonStudied = (lesson: (typeof CURRICULUM_LESSONS)[number]) => {
    completeLesson(lesson.id, 20);
    recordStudiedChapter({
      id: lesson.id,
      title: lesson.title,
      subject: lesson.subjectName,
      classLabel: `Class ${selectedClass.classNum} · ${currentBoardLabel}`,
    });
  };

  return (
    <div className="bg-slate-50 dark:bg-[#070d1d] transition-colors">
      {/* Hub Header & Sub-Navigation */}
      <section className="pt-10 pb-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e1730] dark:to-[#070d1d] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
                India-Wide School Learning · Classes 1–10
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Education Hub
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Choose your State, Board (CBSE, CISCE/ICSE, AP SSC, Telangana SSC, or
                State Board), Class (1–10), Subject, Chapter, and Lesson—or ask{' '}
                <strong className="text-slate-900 dark:text-white">
                  EduSpark AI
                </strong>{' '}
                using text, voice, or textbook photos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono tabular-nums text-slate-600 dark:text-slate-300">
              <span>{INDIAN_STATES.length} States &amp; UTs</span>
              <span aria-hidden="true">·</span>
              <span>
                {completedChaptersCount}/{CURRICULUM_LESSONS.length} Core Lessons
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-teal-700 dark:text-[#65e6c4] font-semibold">
                {data.savedNotes.length} Saved Notes
              </span>
            </div>
          </div>

          {/* Hub Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Education Hub modules"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {[
              { id: 'subjects' as const, label: 'State → Class → Lesson', icon: GraduationCap },
              { id: 'ai-tutor' as const, label: 'EduSpark AI Companion', icon: MessageSquare },
              { id: 'notes' as const, label: 'Chapter-Wise Notes', icon: BookOpen },
              { id: 'exam-prep' as const, label: 'Exam Preparation', icon: ClipboardCheck },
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

      {/* TAB 1: 6-Step India-Wide Education Flow (State -> Board -> Class -> Subject -> Chapter -> Lesson) */}
      {activeTab === 'subjects' && (
        <section className="py-10 sm:py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            {/* Step 1, 2 & 3 Control Panel */}
            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-5 sm:p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Step 1: State Selector */}
                <div>
                  <label
                    htmlFor="eduStateSelect"
                    className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-2"
                  >
                    <span className="font-mono">STEP 01</span>
                    <span>Select Indian State / Union Territory</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="eduStateSelect"
                      value={selectedState.id}
                      onChange={(e) => setStudentProfile({ stateId: e.target.value })}
                      className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-sm font-medium text-slate-900 dark:text-white focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none cursor-pointer"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.name} — {st.stateBoardShort}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    {selectedState.stateBoardFull} · Regional language: {selectedState.regionalLanguage}
                  </p>
                </div>

                {/* Step 2: Board Selector */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
                    <span className="font-mono">STEP 02</span>
                    <span>Select Education Board</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {EDUCATION_BOARDS.map((b) => {
                      const active = data.studentProfile.boardId === b.id;
                      const label =
                        b.id === 'state' ? selectedState.stateBoardShort : b.shortLabel;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() =>
                            setStudentProfile({ boardId: b.id as BoardTypeId })
                          }
                          className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-teal-600 text-white border-teal-600 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:border-[#65e6c4]'
                              : 'bg-slate-50 dark:bg-[#070d1d] border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-teal-600/50 dark:hover:border-white/30'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    Active Board: <strong className="text-slate-800 dark:text-slate-200">{currentBoardLabel}</strong>
                  </p>
                </div>
              </div>

              {/* Step 3: Class 1 to 10 Selector */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                    <span className="font-mono">STEP 03</span>
                    <span>Select Class (Class 1 to Class 10)</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Stage: {selectedClass.stage}
                  </span>
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {CLASS_LEVELS.map((cls) => {
                    const active = cls.classNum === selectedClass.classNum;
                    return (
                      <button
                        key={cls.classNum}
                        type="button"
                        onClick={() => setStudentProfile({ classLevel: cls.classNum })}
                        className={`min-h-[42px] px-2 py-1.5 rounded-xl border font-mono text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-teal-600 text-white border-teal-600 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:border-[#65e6c4]'
                            : 'bg-slate-50 dark:bg-[#070d1d] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-teal-600/50 dark:hover:border-white/30'
                        }`}
                      >
                        Cls {cls.classNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Class 10 / State Board Highlights + Honest Transparency Notice */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-[#070d1d] border border-teal-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <div className="font-semibold text-teal-800 dark:text-[#65e6c4] mb-1">
                    Board Spotlight · {selectedState.name} ({currentBoardLabel})
                  </div>
                  <p>{selectedState.class10Note}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Honest Curriculum Coverage:{' '}
                    </span>
                    Core NCERT &amp; SSC foundational lessons are curated directly below
                    for Classes 1–10. For any specific state textbook chapter or local
                    language question, click <strong>Ask EduSpark AI</strong> for instant
                    board-aware guidance.
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4, 5 & 6 Split Learning Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Step 4 Subject + Step 5 Chapter */}
              <div className="lg:col-span-5 space-y-5">
                {/* Step 4: Subjects */}
                <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                      <span className="font-mono mr-1.5">STEP 04</span>
                      Subjects for Class {selectedClass.classNum}
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {selectedClass.subjects.length} Subjects
                    </span>
                  </div>

                  <div className="space-y-2">
                    {selectedClass.subjects.map((subj) => {
                      const active = subj.id === selectedSubjectId;
                      return (
                        <button
                          key={subj.id}
                          type="button"
                          onClick={() => setSelectedSubjectId(subj.id)}
                          className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'bg-teal-50 dark:bg-[#132043] border-teal-600 dark:border-[#65e6c4]'
                              : 'bg-slate-50 dark:bg-[#070d1d] border-slate-200 dark:border-white/10 hover:border-teal-600/40 dark:hover:border-white/25'
                          }`}
                        >
                          <div className="text-sm font-bold text-slate-900 dark:text-white">
                            {subj.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                            {subj.focus}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 5: Chapters */}
                <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                      <span className="font-mono mr-1.5">STEP 05</span>
                      Chapters in {activeSubjectMeta.name}
                    </div>
                  </div>

                  {matchingChapters.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 space-y-3">
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Curated offline chapter notes for{' '}
                        <strong className="text-slate-900 dark:text-white">
                          Class {selectedClass.classNum} {activeSubjectMeta.name}
                        </strong>{' '}
                        ({currentBoardLabel}) are continuously expanding. Get instant
                        chapter summaries, definitions, and practice Q&amp;A right now
                        from EduSpark AI!
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onAskTutor(
                            activeSubjectMeta.tutorSubject,
                            `Teach me the most important Class ${selectedClass.classNum} ${activeSubjectMeta.name} chapter for ${currentBoardLabel} (${selectedState.name}) with easy explanation, definitions, and 3 Q&A.`
                          );
                          setActiveTab('ai-tutor');
                        }}
                        className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        Ask EduSpark AI for This Syllabus
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {matchingChapters.map((ch) => {
                        const active = activeLesson?.id === ch.id;
                        const done = data.completedLessons.includes(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => setSelectedLessonId(ch.id)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                              active
                                ? 'bg-teal-50 dark:bg-[#132043] border-teal-600 dark:border-[#65e6c4]'
                                : 'bg-slate-50 dark:bg-[#070d1d] border-slate-200 dark:border-white/10 hover:border-teal-600/40 dark:hover:border-white/25'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-mono text-teal-700 dark:text-[#65e6c4] font-semibold">
                                {ch.chapterNumber}
                              </div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                {ch.title}
                              </div>
                            </div>
                            {done && (
                              <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Step 6 Structured Lesson & Notes Viewer */}
              <div className="lg:col-span-7">
                {activeLesson ? (
                  <article className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 sm:p-8 space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-teal-700 dark:text-[#65e6c4] mb-1.5">
                          <span>STEP 06 · LESSON &amp; NOTES</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeLesson.boardBadge}</span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                          {activeLesson.title}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Viewing for {selectedState.name} · {currentBoardLabel} · Class{' '}
                          {selectedClass.classNum}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSavedNote(activeLesson.id)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          data.savedNotes.includes(activeLesson.id)
                            ? 'bg-teal-50 dark:bg-[#65e6c4]/15 border-teal-600 dark:border-[#65e6c4] text-teal-800 dark:text-[#65e6c4]'
                            : 'bg-slate-50 dark:bg-[#070d1d] border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-teal-600 dark:hover:border-[#65e6c4]'
                        }`}
                      >
                        {data.savedNotes.includes(activeLesson.id) ? (
                          <>
                            <BookmarkCheck className="w-4 h-4" />
                            <span>Saved Note</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-4 h-4" />
                            <span>Save Note</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Easy Explanation */}
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        1. Easy Explanation
                      </h3>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                        {activeLesson.easyExplanation}
                      </p>
                    </div>

                    {/* Important Definitions */}
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        2. Important Definitions
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeLesson.definitions.map((def, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10"
                          >
                            <div className="text-xs font-bold text-teal-700 dark:text-[#65e6c4] mb-1">
                              {def.term}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {def.definition}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Formulas / Key Rules */}
                    {activeLesson.formulas.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          3. Key Formulas &amp; Rules
                        </h3>
                        <ul className="space-y-2">
                          {activeLesson.formulas.map((f, idx) => (
                            <li
                              key={idx}
                              className="p-3 rounded-xl bg-teal-50/70 dark:bg-[#132043] border border-teal-200 dark:border-white/10 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100"
                            >
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Important Q&A */}
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        4. Important Questions &amp; Answers
                      </h3>
                      <div className="space-y-3">
                        {activeLesson.importantQA.map((qa, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 space-y-1.5"
                          >
                            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                              Q{idx + 1}. {qa.question}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              <span className="font-semibold text-teal-700 dark:text-[#65e6c4]">
                                Ans:{' '}
                              </span>
                              {qa.answer}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Summary & Everyday Example */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10">
                        <div className="text-xs font-bold text-teal-700 dark:text-[#65e6c4] mb-1">
                          5. Quick Chapter Summary
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {activeLesson.summary}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10">
                        <div className="text-xs font-bold text-teal-700 dark:text-[#65e6c4] mb-1 flex items-center gap-1">
                          <Lightbulb className="w-3.5 h-3.5" />
                          6. Everyday Life Example
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {activeLesson.everydayExample}
                        </p>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={data.completedLessons.includes(activeLesson.id)}
                        onClick={() => handleMarkLessonStudied(activeLesson)}
                        className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                          data.completedLessons.includes(activeLesson.id)
                            ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                            : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {data.completedLessons.includes(activeLesson.id)
                          ? 'Chapter Studied'
                          : 'Mark Studied (+20 XP)'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onAskTutor(activeLesson.tutorSubject, activeLesson.aiPrompt);
                          setActiveTab('ai-tutor');
                        }}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs sm:text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                        Ask EduSpark AI About This Lesson
                      </button>
                    </div>
                  </article>
                ) : (
                  <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 p-8 text-center space-y-4">
                    <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Class {selectedClass.classNum} · {activeSubjectMeta.name}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                      Want step-by-step notes, definitions, or homework help tailored for{' '}
                      <strong>
                        {selectedState.name} ({currentBoardLabel})
                      </strong>
                      ? Ask EduSpark AI directly by typing, speaking, or uploading a
                      textbook page photo.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onAskTutor(
                          activeSubjectMeta.tutorSubject,
                          `Explain key concepts of Class ${selectedClass.classNum} ${activeSubjectMeta.name} for ${currentBoardLabel} (${selectedState.name}) in simple steps.`
                        );
                        setActiveTab('ai-tutor');
                      }}
                      className="min-h-[44px] px-6 py-2.5 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      Open EduSpark AI Companion
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Unified EduSpark AI Companion */}
      {activeTab === 'ai-tutor' && (
        <EduSparkAIProSection externalPrompt={externalPrompt} />
      )}

      {/* TAB 3: Chapter-Wise Notes Library & Saved Notes */}
      {activeTab === 'notes' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Chapter-Wise Notes &amp; Saved Library
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Structured definitions, formulas, exam Q&amp;A, and everyday examples
                  across Classes 1–10 (+20 XP per chapter studied).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSavedOnly((prev) => !prev)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    showSavedOnly
                      ? 'bg-teal-600 text-white border-teal-600 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:border-[#65e6c4]'
                      : 'bg-white dark:bg-[#0e1730] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  Saved Notes ({data.savedNotes.length})
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setNotesSubjectFilter('all')}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  notesSubjectFilter === 'all'
                    ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                    : 'bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                }`}
              >
                All Subjects
              </button>
              {SCHOOL_SUBJECTS.map((subj) => (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setNotesSubjectFilter(subj.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    notesSubjectFilter === subj.id
                      ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                      : 'bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {subj.shortTitle}
                </button>
              ))}
            </div>

            {filteredCuratedLessons.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 p-8 text-center text-sm text-slate-600 dark:text-slate-300">
                {showSavedOnly
                  ? 'No saved notes yet. Click "Save Note" on any chapter to bookmark it for quick revision.'
                  : 'No curated notes match this filter yet—try selecting "All Subjects" or ask EduSpark AI!'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredCuratedLessons.map((note) => {
                  const isDone = data.completedLessons.includes(note.id);
                  const isSaved = data.savedNotes.includes(note.id);
                  return (
                    <article
                      key={note.id}
                      className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                          <span className="font-semibold text-teal-700 dark:text-[#65e6c4]">
                            Class {note.classLevels.join('–')} · {note.subjectName} ·{' '}
                            {note.chapterNumber}
                          </span>
                          <div className="flex items-center gap-2">
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-teal-700 dark:text-[#65e6c4] font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Studied
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleSavedNote(note.id)}
                              aria-label={isSaved ? 'Remove saved note' : 'Save note'}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-teal-700 dark:text-[#65e6c4] cursor-pointer"
                            >
                              {isSaved ? (
                                <BookmarkCheck className="w-4 h-4" />
                              ) : (
                                <Bookmark className="w-4 h-4 text-slate-400" />
                              )}
                            </button>
                          </div>
                        </div>

                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                          {note.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                          {note.easyExplanation}
                        </p>

                        <ul className="space-y-1.5 mb-4">
                          {note.formulas.slice(0, 3).map((pt, idx) => (
                            <li
                              key={idx}
                              className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 flex items-start gap-2 leading-relaxed font-mono"
                            >
                              <span className="text-teal-700 dark:text-[#65e6c4] mt-0.5">
                                •
                              </span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            Summary:{' '}
                          </span>
                          {note.summary}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedLessonId(note.id);
                            setSelectedSubjectId(note.subjectId);
                            if (!note.classLevels.includes(selectedClass.classNum)) {
                              setStudentProfile({
                                classLevel: note.classLevels[note.classLevels.length - 1],
                              });
                            }
                            setActiveTab('subjects');
                          }}
                          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Open Full Lesson
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMarkLessonStudied(note)}
                            disabled={isDone}
                            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                              isDone
                                ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                                : 'bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/15'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isDone ? 'Done' : '+20 XP'}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onAskTutor(note.tutorSubject, note.aiPrompt);
                              setActiveTab('ai-tutor');
                            }}
                            className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-teal-700 dark:text-[#65e6c4]" />
                            Ask AI
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 4: Exam Preparation Roadmap + Quick Formula Strip */}
      {activeTab === 'exam-prep' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Board &amp; School Exam Preparation Roadmap
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Follow a structured countdown checklist and review high-yield revision
                  anchors (+15 XP per step checked off).
                </p>
              </div>
              <span className="text-xs font-mono text-teal-700 dark:text-[#65e6c4] font-semibold">
                {reviewedPrepCount}/{EXAM_PREP_TIPS.length} Milestones Reviewed
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {EXAM_PREP_TIPS.map((tip) => {
                const done = data.completedLessons.includes(tip.id);
                return (
                  <div
                    key={tip.id}
                    className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono text-teal-700 dark:text-[#65e6c4] mb-1.5 font-semibold">
                        {tip.phase}
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {tip.detail}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={done}
                      onClick={() => completeLesson(tip.id, 15)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        done
                          ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                          : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      {done ? 'Strategy Reviewed' : 'Mark Ready (+15 XP)'}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Quick Formula & Grammar Reference Sheet across all 7 subjects */}
            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    7-Subject Rapid Formula &amp; Grammar Sheet
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    High-yield revision anchors across {CHAPTER_NOTES.length} core exam
                    units.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('ai-tutor')}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-teal-700 dark:text-[#65e6c4]" />
                  Practice With EduSpark AI
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {SCHOOL_SUBJECTS.map((subj) => (
                  <div
                    key={subj.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 space-y-1"
                  >
                    <div
                      className="text-xs font-bold"
                      style={{ color: subj.accentHex }}
                    >
                      {subj.title}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {subj.quickFormulaTip}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
