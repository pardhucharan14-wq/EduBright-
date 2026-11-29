import type { TutorSubject } from '../components/EduSparkAIProSection';

export type SubjectId =
  | 'mathematics'
  | 'physical-science'
  | 'biological-science'
  | 'english'
  | 'telugu'
  | 'hindi'
  | 'social-studies';

export interface SchoolSubjectConfig {
  id: SubjectId;
  title: string;
  shortTitle: string;
  tutorSubject: TutorSubject;
  syllabusFocus: string;
  description: string;
  accentHex: string;
  quickFormulaTip: string;
  starterDoubtPrompt: string;
}

export const SCHOOL_SUBJECTS: SchoolSubjectConfig[] = [
  {
    id: 'mathematics',
    title: 'Mathematics',
    shortTitle: 'Maths',
    tutorSubject: 'Maths',
    syllabusFocus: 'Class 10 · Real Numbers, Algebra, Trigonometry, Geometry & Stats',
    description:
      'Step-by-step problem solving across quadratic equations, arithmetic progressions, coordinate geometry, trigonometry, and mensuration.',
    accentHex: '#65e6c4',
    quickFormulaTip: 'Quadratic roots: x = (-b ± √(b² - 4ac)) / 2a · sin²θ + cos²θ = 1',
    starterDoubtPrompt:
      'Teach me how to solve Class 10 quadratic equations step by step with one clear example.',
  },
  {
    id: 'physical-science',
    title: 'Physical Science',
    shortTitle: 'Physical Sci.',
    tutorSubject: 'Physical Science',
    syllabusFocus: 'Class 10 · Heat, Optics, Electricity, Periodic Table & Carbon',
    description:
      'Refraction of light, lenses, electric circuits, electromagnetism, acids & bases, metals, and organic chemistry.',
    accentHex: '#38bdf8',
    quickFormulaTip: 'Ohm’s Law: V = I × R · Lens Power: P = 1 / f(m) in Dioptres',
    starterDoubtPrompt:
      'Explain convex and concave lens sign convention and Ohm’s Law simply for Class 10.',
  },
  {
    id: 'biological-science',
    title: 'Biological Science',
    shortTitle: 'Biology',
    tutorSubject: 'Biological Science',
    syllabusFocus: 'Class 10 · Life Processes, Nervous System, Genetics & Ecology',
    description:
      'Nutrition, respiration, double circulation, kidney filtration, hormones, heredity, and environmental conservation.',
    accentHex: '#34d399',
    quickFormulaTip: 'Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ · F2 Monohybrid ratio = 3:1',
    starterDoubtPrompt:
      'Explain human double circulation and nephron filtration clearly for Class 10 Biology.',
  },
  {
    id: 'english',
    title: 'English',
    shortTitle: 'English',
    tutorSubject: 'English',
    syllabusFocus: 'Class 10 · Grammar, Voice, Clauses, Vocabulary & Composition',
    description:
      'Active and passive voice, reported speech, conditionals, relative clauses, comprehension, and formal writing formats.',
    accentHex: '#818cf8',
    quickFormulaTip: 'Passive voice: Object + be-form + Past Participle (V3) + by + Subject',
    starterDoubtPrompt:
      'Explain Active to Passive Voice and Reported Speech rules with clear Class 10 examples.',
  },
  {
    id: 'telugu',
    title: 'Telugu',
    shortTitle: 'తెలుగు',
    tutorSubject: 'Telugu',
    syllabusFocus: 'Class 10 · సంధులు, సమాసాలు, అలంకారాలు, ఛందస్సు & సాహిత్యం',
    description:
      'తెలుగు వ్యాకరణం, సంధులు, సమాసాలు, ఛందస్సు, ప్రకృతి-వికృతులు, జాతీయాలు మరియు పద్యాల భావాలు.',
    accentHex: '#fbbf24',
    quickFormulaTip: 'ఉత్పలమాల: భ ర న భ భ ర వ (20 అక్షరాలు) · చంపకమాల: న జ భ జ జ జ ర (21 అక్షరాలు)',
    starterDoubtPrompt:
      'తెలుగు వ్యాకరణంలోని ముఖ్యమైన సంధులు మరియు సమాసాలను సులభంగా తెలుగులో వివరించండి.',
  },
  {
    id: 'hindi',
    title: 'Hindi',
    shortTitle: 'हिन्दी',
    tutorSubject: 'Hindi',
    syllabusFocus: 'Class 10 · संधि, समास, मुहावरे, वाच्य एवं लेखन कौशल',
    description:
      'हिन्दी व्याकरण, संधि-विच्छेद, समास, वाच्य परिवर्तन, मुहावरे, रस-अलंकार तथा औपचारिक पत्र लेखन।',
    accentHex: '#fb7185',
    quickFormulaTip: 'संधि = दो वर्णों का मेल · समास = दो या अधिक शब्दों का संक्षिप्त मेल',
    starterDoubtPrompt:
      'हिन्दी व्याकरण में संधि, समास और वाच्य के नियम सरल उदाहरण सहित समझाएं।',
  },
  {
    id: 'social-studies',
    title: 'Social Studies',
    shortTitle: 'Social',
    tutorSubject: 'Social Studies',
    syllabusFocus: 'Class 10 · Geography, World History, Indian Constitution & Economics',
    description:
      'Indian relief and rivers, monsoon patterns, Indian freedom movement, constitutional federalism, and development indicators.',
    accentHex: '#a78bfa',
    quickFormulaTip: 'HDI combines Income (Per Capita), Health (Life Expectancy), and Education',
    starterDoubtPrompt:
      'Compare Himalayan and Peninsular rivers and explain HDI in Class 10 Social Studies.',
  },
];
