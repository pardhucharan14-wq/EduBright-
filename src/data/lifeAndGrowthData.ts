export interface LifeSkillLesson {
  id: string;
  title: string;
  focus: string;
  scenario: string;
  actionSteps: [string, string, string];
  reflectionPrompt: string;
  assistantStarter: string;
}

export interface LeadershipModule {
  id: string;
  title: string;
  summary: string;
  actionPoint: string;
}

export interface SelfImprovementChallenge {
  id: string;
  title: string;
  duration: string;
  description: string;
  dailyRule: string;
  xpReward: number;
}

export const LIFE_SKILL_LESSONS: LifeSkillLesson[] = [
  {
    id: 'life-failure',
    title: 'Handling Failure',
    focus: 'Separating one score from your worth and extracting feedback',
    scenario:
      'You prepared hard for a Maths test, yet scored lower than expected because of silly calculation slips.',
    actionSteps: [
      'Pause and breathe before judging yourself—one test measures today’s method, not your potential.',
      'Sort mistakes into three buckets: Concept Gap, Rushed Calculation, or Question Misread.',
      'Pick just one weak area and fix 3 similar problems tomorrow.',
    ],
    reflectionPrompt: 'What is one specific mistake from your last setback that you can turn into a strength this week?',
    assistantStarter: 'I got lower marks than I hoped even though I studied hard. How do I bounce back calmly?',
  },
  {
    id: 'life-stress',
    title: 'Managing Stress',
    focus: 'Calming your body first so your mind can think clearly',
    scenario:
      'Homework, family expectations, and revision deadlines all pile up at once, leaving your chest tight and mind blank.',
    actionSteps: [
      'Use 4-4-4 breathing (inhale 4s, hold 4s, exhale 4s) for 60 seconds to lower physical tension.',
      'Write every worrying task down on paper—worries feel larger when swirling inside your head.',
      'Choose only ONE small 15-minute task to finish right now and protect sleep.',
    ],
    reflectionPrompt: 'Which daily trigger creates the most stress for you, and what 5-minute reset helps you calm down?',
    assistantStarter: 'I feel overwhelmed by too many tasks at once and cannot focus. Can you suggest a calm plan?',
  },
  {
    id: 'life-exam-pressure',
    title: 'Exam Pressure',
    focus: 'Turning board-exam nerves into steady preparation',
    scenario:
      'Friends are bragging about finishing three revisions while you still have two chapters left.',
    actionSteps: [
      'Stop comparing timelines—focus strictly on your own daily syllabus blocks.',
      'Switch from passive reading to active recall (write key points from memory, then check).',
      'Keep the night before exams light: quick formula sheets, water, and 8 hours of sleep.',
    ],
    reflectionPrompt: 'What realistic revision routine can you follow consistently without burning out?',
    assistantStarter: 'Board exams are making me nervous and I keep comparing myself to classmates. How do I handle exam pressure?',
  },
  {
    id: 'life-friendship',
    title: 'Friendship Problems',
    focus: 'Respectful boundaries, listening, and resolving misunderstandings',
    scenario:
      'A close friend suddenly stops replying or joins teasing that hurts your feelings.',
    actionSteps: [
      'Avoid reacting impulsively in group chats when emotions are heated.',
      'Use calm "I" statements in private: "I felt hurt when..." instead of blaming.',
      'Notice healthy boundaries—true friends respect your dignity; reach out to a parent or teacher if bullying occurs.',
    ],
    reflectionPrompt: 'What qualities make someone a genuinely supportive friend, and how do you show those qualities too?',
    assistantStarter: 'My friend and I had a misunderstanding and now things feel awkward. How can I talk to them calmly?',
  },
  {
    id: 'life-decision-making',
    title: 'Decision-Making',
    focus: 'Weighing short-term impulse against long-term goals',
    scenario:
      'Friends invite you to game late at night right before an important morning class or unit test.',
    actionSteps: [
      'Ask the 10-10-10 question: How will I feel about this choice in 10 hours, 10 days, and 10 weeks?',
      'List your two main options along with one upside and one downside for each.',
      'Decide cleanly and stick to it without endless second-guessing.',
    ],
    reflectionPrompt: 'Think of an upcoming choice this week—how does the 10-10-10 rule clarify it?',
    assistantStarter: 'I struggle to say no when friends push me to waste study time. How do I make stronger decisions?',
  },
  {
    id: 'life-time-management',
    title: 'Time Management',
    focus: 'Protecting energy with realistic blocks rather than impossible schedules',
    scenario:
      'You write a 12-hour timetable on Sunday, miss two hours on Monday, and abandon the whole schedule.',
    actionSteps: [
      'Schedule only 3 Non-Negotiable Priorities per day instead of packing every minute.',
      'Study in focused 25-minute blocks with phone in another room, followed by 5-minute stretch breaks.',
      'Leave a 30-minute "catch-up buffer" every evening so small delays never derail your week.',
    ],
    reflectionPrompt: 'Which time of day is your sharpest focus window, and what distracts you most during it?',
    assistantStarter: 'My study timetables always fail after two days. Can you help me build a realistic daily routine?',
  },
  {
    id: 'life-communication',
    title: 'Communication Skills',
    focus: 'Speaking clearly, listening actively, and asking thoughtful questions',
    scenario:
      'You have a genuine doubt in class or want to explain a perspective to parents, but freeze up.',
    actionSteps: [
      'Listen completely without planning your reply while the other person is speaking.',
      'Summarize your core point in one clear sentence first, then add 1–2 supporting details.',
      'Ask open questions ("Could you clarify how...") rather than staying silent out of fear.',
    ],
    reflectionPrompt: 'Where can you practice speaking clearly once today—in class, with family, or with a friend?',
    assistantStarter: 'I feel shy asking doubts in class or expressing my thoughts clearly. How can I improve my communication?',
  },
  {
    id: 'life-confidence',
    title: 'Building Confidence',
    focus: 'Confidence comes from kept small promises, not pretending to be fearless',
    scenario:
      'Self-doubt whispers "I am not smart enough" whenever a new topic looks unfamiliar.',
    actionSteps: [
      'Keep small daily promises to yourself—every completed 20-minute promise builds real self-trust.',
      'Replace "I can’t do this" with "I haven’t mastered this yet—what is step one?"',
      'Track three wins each Friday, no matter how small, so your brain remembers evidence of growth.',
    ],
    reflectionPrompt: 'Name one skill you once found hard that feels natural today because you practiced.',
    assistantStarter: 'I often doubt myself when comparing with toppers. How do I build steady self-confidence?',
  },
  {
    id: 'life-problem-solving',
    title: 'Problem-Solving',
    focus: 'Breaking tangled real-life problems into solvable parts',
    scenario:
      'A group project teammate hasn’t done their section two days before submission.',
    actionSteps: [
      'Define the exact core problem clearly ("We are missing slides 4–6 before Thursday").',
      'Brainstorm 3 practical solutions without immediately dismissing any.',
      'Pick the fastest cooperative fix—reassign smaller pieces cleanly and update your teacher early if needed.',
    ],
    reflectionPrompt: 'What problem are you facing right now that gets easier once broken into two smaller steps?',
    assistantStarter: 'Our school project team is behind schedule and nobody is coordinating. How do I solve this smoothly?',
  },
  {
    id: 'life-setting-goals',
    title: 'Setting Goals',
    focus: 'Turning big dreams into clear, realistic weekly targets',
    scenario:
      'You want to score 90%+ or master coding this year, yet weeks slip by because the goal feels too huge to start.',
    actionSteps: [
      'Make goals specific and measurable ("Complete 2 Maths exercise sets by Friday") instead of vague ("Study more").',
      'Break a 30-day goal into tiny 20-minute daily checkpoints you can finish even on busy school days.',
      'Review progress every Sunday evening and adjust calmly without giving up after a missed day.',
    ],
    reflectionPrompt: 'Write one clear academic or personal goal you can finish within the next 7 days.',
    assistantStarter: 'I set big goals at the start of every term but lose track after a week. How do I set goals I actually finish?',
  },
  {
    id: 'life-positive-habits',
    title: 'Developing Positive Habits',
    focus: 'Making good study, health, and focus routines automatic',
    scenario:
      'Checking phone notifications right after school eats up an hour before you even open your study bag.',
    actionSteps: [
      'Use Habit Stacking: attach a new good habit to an existing daily cue ("Right after drinking evening milk, I open my Maths notebook for 15 minutes").',
      'Shape your environment—keep your study desk clear and leave distractions outside reach during study blocks.',
      'Never miss twice: if you skip one day due to exams or family events, restart calmly the very next day.',
    ],
    reflectionPrompt: 'Which small 10-minute habit would improve your mornings or evenings if you kept it for 7 days?',
    assistantStarter: 'I want to build consistent study and sleep habits without relying on willpower alone. Where should I start?',
  },
];

export const LEADERSHIP_MODULES: LeadershipModule[] = [
  {
    id: 'lead-1',
    title: 'Lead by Example First',
    summary:
      'Real leadership starts before holding any title: showing up prepared, keeping promises, and staying calm when plans change.',
    actionPoint: 'Be the first in your study group to finish your share cleanly on time.',
  },
  {
    id: 'lead-2',
    title: 'Active Listening & Empathy',
    summary:
      'Great student leaders listen to quieter teammates, ask "What do you think?", and make sure everyone feels heard.',
    actionPoint: 'In your next group discussion, invite one quiet classmate to share their idea.',
  },
  {
    id: 'lead-3',
    title: 'Ownership Over Blame',
    summary:
      'When something goes wrong, leaders focus on fixing the issue and preventing repeats instead of pointing fingers.',
    actionPoint: 'When a mistake happens this week, ask: "What part can I fix right now?"',
  },
  {
    id: 'lead-4',
    title: 'Clear Delegation & Encouragement',
    summary:
      'Break team projects into fair, clear roles with deadlines, and recognize others’ effort publicly.',
    actionPoint: 'Thank a peer or family member specifically for something helpful they did today.',
  },
];

export const SELF_IMPROVEMENT_CHALLENGES: SelfImprovementChallenge[] = [
  {
    id: 'grow-focus-7',
    title: '7-Day Distraction-Free Focus Sprint',
    duration: '7 Days',
    description:
      'Complete at least one 25-minute deep study session every day with notifications turned off.',
    dailyRule: 'Phone in another room during 1 study block daily.',
    xpReward: 25,
  },
  {
    id: 'grow-sleep-7',
    title: '7-Day Digital Sunset & Rest Routine',
    duration: '7 Days',
    description:
      'Put screens away 30 minutes before sleep to improve memory retention and morning energy.',
    dailyRule: 'No social media or videos 30 minutes before bedtime.',
    xpReward: 25,
  },
  {
    id: 'grow-clarity-14',
    title: '14-Day Teach-Back Mastery Challenge',
    duration: '14 Days',
    description:
      'After learning any concept in school, money, or tech, explain it aloud in 3 simple sentences.',
    dailyRule: 'Explain 1 concept clearly in your own words each day.',
    xpReward: 25,
  },
];
