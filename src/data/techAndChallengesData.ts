import { getTodayKey } from '../context/PlatformProgressContext';

export interface FutureTechModule {
  id: string;
  title: string;
  category: string;
  summary: string;
  coreConcepts: string[];
  practicalActivity: {
    title: string;
    prompt: string;
    workedExample: string;
    steps: [string, string, string];
  };
}

export interface DailyChallengeItem {
  id: string;
  domain:
    | 'Daily Learning Task'
    | 'General Knowledge'
    | 'Science Fact'
    | 'Maths Thinking'
    | 'Vocabulary';
  title: string;
  taskDescription: string;
  actionSteps: [string, string];
  highlightBox?: string;
  takeawayPrompt: string;
  xpReward: number;
}

export const FUTURE_TECH_MODULES: FutureTechModule[] = [
  {
    id: 'tech-ai',
    title: 'Artificial Intelligence',
    category: 'AI Literacy',
    summary:
      'AI systems learn patterns from large amounts of data to recognize images, translate languages, and generate explanations—but they predict likely outputs and still need human verification.',
    coreConcepts: [
      'Machine Learning finds patterns in examples instead of relying only on hard-coded if/else rules.',
      'Good prompts give context, audience level (e.g., Class 6 or Class 10), and clear output format.',
      'Always verify critical math, dates, and science facts—AI can make confident mistakes.',
    ],
    practicalActivity: {
      title: 'Prompt Clarity Upgrade Lab',
      prompt: 'Compare a vague prompt ("Explain Ohm law") against a structured prompt.',
      workedExample:
        'Strong Prompt: "Explain Ohm’s Law simply for a Class 10 student with formula units and 1 everyday circuit example."',
      steps: [
        'State your class level, board, or learning goal clearly.',
        'Ask for step-by-step reasoning or concrete examples.',
        'Verify formulas and numbers independently in your textbook.',
      ],
    },
  },
  {
    id: 'tech-coding',
    title: 'Coding & Computational Thinking',
    category: 'Programming',
    summary:
      'Coding turns human problem-solving into precise, repeatable instructions using variables, conditions, loops, and functions.',
    coreConcepts: [
      'Decomposition breaks a big app into small testable parts.',
      'Loops repeat predictable tasks reliably without copying code.',
      'Debugging means tracing variable values step by step rather than guessing randomly.',
    ],
    practicalActivity: {
      title: 'Loop & Variable Trace Practice',
      prompt: 'Trace how state changes line by line inside a simple accumulator loop.',
      workedExample:
        'total = 0; for n in [2, 4, 6]: total = total + n  →  Step 1: 2, Step 2: 6, Step 3: 12.',
      steps: [
        'Write down the initial variable value before the loop starts.',
        'Update the variable after each iteration one line at a time.',
        'Confirm edge cases such as an empty list or zero input.',
      ],
    },
  },
  {
    id: 'tech-computer-basics',
    title: 'Computer Basics',
    category: 'Foundational Computing',
    summary:
      'Understanding hardware (CPU, RAM, storage, input/output devices), operating systems, and clean folder management builds confidence for school projects and future careers.',
    coreConcepts: [
      'RAM holds active working data fast (temporary), while SSD/HDD stores files permanently.',
      'Operating Systems (Windows, macOS, Linux, Android) manage memory, apps, and hardware smoothly.',
      'Organized folders (Class10/Maths/Notes) and regular cloud/USB backups prevent lost schoolwork.',
    ],
    practicalActivity: {
      title: 'Clean File & Keyboard Shortcut Drill',
      prompt: 'Practice organizing project files cleanly and using essential productivity shortcuts.',
      workedExample:
        'Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+Z (Undo), Ctrl+S (Save), Ctrl+F (Find text on page).',
      steps: [
        'Create one clear folder per school subject with descriptive filenames.',
        'Use Ctrl+S regularly while typing assignments so nothing is lost.',
        'Learn how CPU, RAM, and storage work together when opening an app.',
      ],
    },
  },
  {
    id: 'tech-digital-skills',
    title: 'Digital Skills & Productivity',
    category: 'Modern Workplace Skills',
    summary:
      'Practical digital skills include creating neat documents and slide presentations, verifying online sources before believing claims, and collaborating respectfully online.',
    coreConcepts: [
      'Spreadsheets organize marks, budgets, and science lab tables using formulas like =SUM() and =AVERAGE().',
      'Fact-checking: verify surprising social media claims with official textbooks or trusted news.',
      'Digital footprint: anything posted or shared online can remain visible—communicate thoughtfully.',
    ],
    practicalActivity: {
      title: 'Reliable Source & Spreadsheet Check',
      prompt: 'Evaluate an online study article and structure a clean 3-column table.',
      workedExample:
        'Compare Author/Institution, Date Published, and Evidence Cited before quoting any statistic.',
      steps: [
        'Check who published the website and whether sources are cited.',
        'Summarize findings cleanly with headings and bullet points instead of copy-pasting.',
        'Keep personal phone numbers, addresses, and school IDs private online.',
      ],
    },
  },
  {
    id: 'tech-cybersecurity',
    title: 'Cybersecurity Awareness',
    category: 'Digital Safety',
    summary:
      'Protecting your accounts, devices, and digital identity requires strong unique passwords, two-factor authentication (2FA), and spotting social-engineering scams.',
    coreConcepts: [
      'Never reuse the same password across important email, study, or payment accounts.',
      'Phishing messages create fake urgency ("Account blocked—click now!") to steal logins or OTPs.',
      'No legitimate bank, school, or service ever asks for your OTP or PIN.',
    ],
    practicalActivity: {
      title: '3-Point Phishing Safety Checklist',
      prompt: 'Inspect any urgent link, unknown attachment, or OTP request using three rules.',
      workedExample:
        'Red Flag: "Verify KYC in 10 mins at bit.ly/urgent" → Fake urgency + shortened unknown link = Ignore and delete.',
      steps: [
        'Check whether artificial urgency is pressuring you not to think.',
        'Inspect the full sender address and domain spelling carefully.',
        'Never share OTPs, UPI PINs, or passwords with anyone.',
      ],
    },
  },
  {
    id: 'tech-entrepreneurship',
    title: 'Entrepreneurship',
    category: 'Startup Thinking',
    summary:
      'Entrepreneurship starts by spotting a real everyday problem people care about, testing a tiny simple solution early, and learning directly from user feedback.',
    coreConcepts: [
      'Problem-first thinking beats building features nobody asked for.',
      'Minimum Viable Product (MVP): test the core idea cheaply before scaling.',
      'Consistent value creates trust and word-of-mouth growth.',
    ],
    practicalActivity: {
      title: '1-Minute Student Problem Discovery',
      prompt: 'Draft a clear problem statement before building any product or project.',
      workedExample:
        'Problem: "Students waste time searching scattered notebooks." → MVP: "One organized chapter formula sheet tested with 10 classmates."',
      steps: [
        'Interview 5–10 classmates about a genuine daily friction.',
        'Test the smallest useful solution without big spending.',
        'Measure whether people actually use it twice before expanding.',
      ],
    },
  },
  {
    id: 'tech-digital-marketing',
    title: 'Digital Marketing',
    category: 'Growth & Communication',
    summary:
      'Ethical digital marketing helps the right audience discover useful products through clear storytelling, search relevance, helpful content, and measurable feedback.',
    coreConcepts: [
      'Clarity beats hype: explain who a product helps and what problem it solves.',
      'SEO and helpful educational content build long-term organic discovery.',
      'Respect user privacy and avoid clickbait—misleading claims destroy trust fast.',
    ],
    practicalActivity: {
      title: 'Clear Value Message Builder',
      prompt: 'Replace vague hype with an honest, helpful headline for a student tool.',
      workedExample:
        'Instead of "Magic Topper Secret!", write "Step-by-step Class 10 Maths explanations in English & Telugu."',
      steps: [
        'Name exactly who the tool or project serves.',
        'State the concrete benefit in plain, honest language.',
        'Focus on helpful tutorials rather than spam or clickbait.',
      ],
    },
  },
  {
    id: 'tech-business',
    title: 'Business Basics',
    category: 'Unit Economics',
    summary:
      'Every sustainable business understands revenue (money coming in), costs (fixed + variable expenses), profit, and customer retention.',
    coreConcepts: [
      'Profit = Total Revenue − Total Costs (high sales with higher costs still loses money).',
      'Fixed costs (rent, software) stay steady; variable costs (materials) rise per item sold.',
      'Keeping existing customers happy costs far less than constantly chasing new ones.',
    ],
    practicalActivity: {
      title: 'School Fair Profit & Break-Even Check',
      prompt: 'Calculate net profit cleanly before pricing an item.',
      workedExample:
        'Sell 40 notebooks at ₹60 (₹2,400 revenue) with ₹40 material cost each + ₹500 stall fee (₹2,100 cost) → ₹300 net profit.',
      steps: [
        'Separate fixed one-time costs from per-unit variable costs.',
        'Compute contribution per unit (Selling Price − Variable Cost).',
        'Verify break-even units = Fixed Cost ÷ Contribution per unit.',
      ],
    },
  },
  {
    id: 'tech-creative',
    title: 'Innovation & Creative Thinking',
    category: 'Problem Design',
    summary:
      'Creative thinking combines curiosity, connecting ideas across different subjects, and asking "What if we tried this differently?" without self-censorship during brainstorming.',
    coreConcepts: [
      'Divergent thinking (generating many ideas) comes before convergent thinking (selecting the best one).',
      'SCAMPER prompts: Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse.',
      'Constraints often spark sharper creativity than unlimited budgets.',
    ],
    practicalActivity: {
      title: 'SCAMPER Idea Sprint',
      prompt: 'Use two SCAMPER lenses to improve an ordinary study notebook.',
      workedExample:
        'Combine + Adapt: Add tear-out formula flashcards inside the back cover of a regular notebook.',
      steps: [
        'List 5 raw ideas without criticizing any of them first.',
        'Apply Substitute or Combine to merge two practical concepts.',
        'Pick the simplest idea you can prototype today.',
      ],
    },
  },
];

const LEARNING_TASK_BANK: Omit<DailyChallengeItem, 'id' | 'domain' | 'xpReward'>[] = [
  {
    title: 'Active Recall 10-Minute Sprint',
    taskDescription:
      'Pick one chapter from your current class, close the book, and write down 3 key formulas or definitions purely from memory.',
    actionSteps: [
      'Write the 3 core points on paper without peeking.',
      'Check your Chapter Notes and highlight any detail you missed.',
    ],
    takeawayPrompt: 'Which concept did you recall cleanly today (optional)?',
  },
  {
    title: 'Teach-Back Concept Clarity',
    taskDescription:
      'Explain one concept (like Ohm’s Law, Photosynthesis, or Fractions) in 3 simple sentences as if teaching a younger student.',
    actionSteps: [
      'Say or write the 3-sentence explanation in plain language.',
      'Ask EduSpark AI if any step feels unclear.',
    ],
    takeawayPrompt: 'Write your 1-line simple summary here (optional)...',
  },
];

const GK_CHALLENGE_BANK: Omit<DailyChallengeItem, 'id' | 'domain' | 'xpReward'>[] = [
  {
    title: 'India’s Constitutional & Space Milestones',
    taskDescription:
      'Test your general awareness: Connect ISRO’s Chandrayaan-3 lunar south-pole landing (August 2023) with India’s Constitutional Fundamental Duties (Article 51A(h) encouraging scientific temper).',
    highlightBox:
      'Fact Prompt: Which Indian city hosts ISRO’s headquarters, and what does "Scientific Temper" mean in daily life?',
    actionSteps: [
      'Note the answer: ISRO HQ is in Bengaluru; Scientific Temper means questioning with evidence and curiosity.',
      'Share one fascinating Indian science or geography fact with family tonight.',
    ],
    takeawayPrompt: 'One new GK fact you learned today (optional)...',
  },
  {
    title: 'Rivers, States & Heritage Check',
    taskDescription:
      'Trace the journey of the Godavari River ("Dakshina Ganga") across Maharashtra, Telangana, and Andhra Pradesh to the Bay of Bengal.',
    highlightBox:
      'Fact Prompt: Name two states in your region and identify their official language and state board.',
    actionSteps: [
      'Picture India’s physical map and locate Western Ghats where Peninsular rivers originate.',
      'Verify your own State & Board inside the EduSpark Education Hub.',
    ],
    takeawayPrompt: 'Which river or state fact stood out to you (optional)?',
  },
];

const SCIENCE_FACT_BANK: Omit<DailyChallengeItem, 'id' | 'domain' | 'xpReward'>[] = [
  {
    title: 'Why the Sky Appears Blue & Sunsets Glow Red',
    taskDescription:
      'Sunlight contains all rainbow colors. Nitrogen and oxygen molecules scatter shorter blue wavelengths far more than longer red wavelengths (Rayleigh scattering).',
    highlightBox:
      'Science Fact: At sunset, sunlight travels through a much thicker layer of atmosphere—blue scatters away first, leaving warm oranges and reds.',
    actionSteps: [
      'Connect this scattering concept to why danger signals use red light.',
      'Try adjusting water temperature or curves in the interactive Hero Concept Lab!',
    ],
    takeawayPrompt: 'Note another everyday optics or light phenomenon you’ve noticed (optional)...',
  },
  {
    title: 'Why Ice Floats on Liquid Water',
    taskDescription:
      'Most substances shrink and sink when frozen—but hydrogen bonds hold water molecules in an open hexagonal ice lattice, making ice ~9% less dense than liquid water!',
    highlightBox:
      'Science Fact: Because ice floats on top, lakes freeze from the surface downward, insulating fish and aquatic life underneath.',
    actionSteps: [
      'Notice how an ice cube floats in a glass of water right at home.',
      'Explain in 1 sentence how density decides floating vs sinking.',
    ],
    takeawayPrompt: 'Write your quick density takeaway (optional)...',
  },
];

const MATHS_THINKING_BANK: Omit<DailyChallengeItem, 'id' | 'domain' | 'xpReward'>[] = [
  {
    title: 'Mental Math: Squaring Numbers Ending in 5',
    taskDescription:
      'Discover the algebraic beauty behind why 25² = 625 and 65² = 4225 instantly without a calculator.',
    highlightBox:
      'Pattern Clue: Multiply the tens digit n by (n + 1), then attach 25! Example: 35² → 3 × 4 = 12 → 1225. Proof: (10n + 5)² = 100n(n + 1) + 25.',
    actionSteps: [
      'Compute 45², 75², and 95² mentally using n × (n + 1) followed by 25.',
      'Check if you can expand (10n + 5)² algebraically to verify why it works!',
    ],
    takeawayPrompt: 'Write your mental answers for 45² and 75² here (optional)...',
  },
  {
    title: 'Compounding & Doubling Time (Rule of 72)',
    taskDescription:
      'Explore how quickly any growing quantity doubles when compounded steadily: Approximate Doubling Years ≈ 72 ÷ Annual Growth Rate (%).',
    highlightBox:
      'Math Thinking: At 8% annual growth, money doubles in roughly 72 ÷ 8 = 9 years; at 12%, in ~6 years!',
    actionSteps: [
      'Calculate doubling time for 6%, 9%, and 12% rates using 72 ÷ rate.',
      'Test your answer inside Money Matters → Compound Interest & SIP Lab.',
    ],
    takeawayPrompt: 'How many years does 9% growth take to double (optional)?',
  },
];

const VOCABULARY_BANK: Omit<DailyChallengeItem, 'id' | 'domain' | 'xpReward'>[] = [
  {
    title: 'Word Power: "Resilience", "Hypothesis" & "Diversify"',
    taskDescription:
      'Upgrade your academic, science, and money vocabulary by using three high-value words naturally in sentences today.',
    highlightBox:
      'Resilience (bouncing back calmly from setbacks) · Hypothesis (a testable scientific explanation) · Diversify (spreading resources safely across options).',
    actionSteps: [
      'Say or write one original sentence using either "Resilience" or "Hypothesis".',
      'Bonus: practice translating one word into Telugu (తెలుగు) or Hindi (हिन्दी) with EduSpark AI.',
    ],
    takeawayPrompt: 'Draft your own sample sentence using one word above (optional)...',
  },
  {
    title: 'Word Power: "Concise", "Momentum" & "Verify"',
    taskDescription:
      'Strong communicators write concisely, build steady study momentum, and always verify facts before sharing.',
    highlightBox:
      'Concise (clear and brief without fluff) · Momentum (steady forward progress) · Verify (confirm truth using reliable evidence).',
    actionSteps: [
      'Rewrite one long 20-word note into a crisp 10-word concise summary.',
      'Verify one formula or definition from your notes today.',
    ],
    takeawayPrompt: 'Write your concise 1-sentence study tip here (optional)...',
  },
];

export function getTodaysChallenges(): DailyChallengeItem[] {
  const today = getTodayKey();
  const daySeed = today
    .split('-')
    .reduce((acc, part) => acc + Number(part || 0), 0);

  const pick = <T,>(arr: T[], offset: number): T =>
    arr[(daySeed + offset) % arr.length];

  const task = pick(LEARNING_TASK_BANK, 0);
  const gk = pick(GK_CHALLENGE_BANK, 1);
  const sci = pick(SCIENCE_FACT_BANK, 2);
  const math = pick(MATHS_THINKING_BANK, 3);
  const vocab = pick(VOCABULARY_BANK, 4);

  return [
    { ...task, id: `dc-task-${today}`, domain: 'Daily Learning Task', xpReward: 30 },
    { ...gk, id: `dc-gk-${today}`, domain: 'General Knowledge', xpReward: 25 },
    { ...sci, id: `dc-sci-${today}`, domain: 'Science Fact', xpReward: 25 },
    { ...math, id: `dc-math-${today}`, domain: 'Maths Thinking', xpReward: 30 },
    { ...vocab, id: `dc-vocab-${today}`, domain: 'Vocabulary', xpReward: 20 },
  ];
}
