import type { TutorSubject } from '../components/EduSparkAIProSection';
import { FINANCE_LESSONS } from './financeData';
import { LIFE_SKILL_LESSONS } from './lifeAndGrowthData';
import { FUTURE_TECH_MODULES } from './techAndChallengesData';

export type BoardTypeId = 'state' | 'cbse' | 'icse';

export interface IndianStateInfo {
  id: string;
  name: string;
  region: 'South' | 'North' | 'West' | 'East' | 'Central' | 'Northeast' | 'Union Territory';
  stateBoardShort: string;
  stateBoardFull: string;
  regionalLanguage: string;
  class10Note: string;
}

export interface EducationBoardOption {
  id: BoardTypeId;
  name: string;
  shortLabel: string;
  description: string;
}

export interface ClassLevelOption {
  classNum: number;
  label: string;
  stage: 'Primary (Classes 1–5)' | 'Middle (Classes 6–8)' | 'Secondary (Classes 9–10)';
  subjects: {
    id: string;
    name: string;
    tutorSubject: TutorSubject;
    focus: string;
  }[];
}

export interface LessonDefinition {
  term: string;
  definition: string;
}

export interface LessonQA {
  question: string;
  answer: string;
}

export interface CurriculumLesson {
  id: string;
  classLevels: number[];
  subjectId: string;
  subjectName: string;
  tutorSubject: TutorSubject;
  boardFocus: 'all' | 'cbse' | 'icse' | 'ap-ts-ssc' | 'state';
  boardBadge: string;
  chapterNumber: string;
  title: string;
  easyExplanation: string;
  definitions: LessonDefinition[];
  formulas: string[];
  importantQA: LessonQA[];
  summary: string;
  everydayExample: string;
  aiPrompt: string;
}

export const EDUCATION_BOARDS: EducationBoardOption[] = [
  {
    id: 'state',
    name: 'State Board (SCERT / SSC)',
    shortLabel: 'State Board',
    description: 'Official state textbook framework tailored to your selected state.',
  },
  {
    id: 'cbse',
    name: 'CBSE (NCERT Aligned)',
    shortLabel: 'CBSE',
    description: 'Central Board of Secondary Education following NCERT textbooks nationwide.',
  },
  {
    id: 'icse',
    name: 'CISCE / ICSE',
    shortLabel: 'CISCE / ICSE',
    description: 'Council for the Indian School Certificate Examinations curriculum.',
  },
];

export const INDIAN_STATES: IndianStateInfo[] = [
  {
    id: 'ap',
    name: 'Andhra Pradesh',
    region: 'South',
    stateBoardShort: 'AP SSC (BSEAP)',
    stateBoardFull: 'Board of Secondary Education, Andhra Pradesh (AP SCERT)',
    regionalLanguage: 'Telugu',
    class10Note:
      'AP SSC Class 10 follows AP SCERT textbooks with Physical Science & Biological Science as distinct science papers alongside Mathematics, English, Telugu, Hindi, and Social Studies.',
  },
  {
    id: 'ts',
    name: 'Telangana',
    region: 'South',
    stateBoardShort: 'Telangana SSC (BSET)',
    stateBoardFull: 'Board of Secondary Education, Telangana (TS SCERT)',
    regionalLanguage: 'Telugu',
    class10Note:
      'Telangana SSC Class 10 emphasizes TS SCERT conceptual understanding in Physical Science, Biological Science, Mathematics, Languages (Telugu/Hindi/English), and Social Studies.',
  },
  {
    id: 'tn',
    name: 'Tamil Nadu',
    region: 'South',
    stateBoardShort: 'TN State Board (Samacheer Kalvi)',
    stateBoardFull: 'Directorate of Government Examinations, Tamil Nadu (DGE TN)',
    regionalLanguage: 'Tamil',
    class10Note:
      'Tamil Nadu SSLC follows the Samacheer Kalvi unified textbook system across Mathematics, Science, Social Science, English, and Tamil.',
  },
  {
    id: 'ka',
    name: 'Karnataka',
    region: 'South',
    stateBoardShort: 'Karnataka SSLC (KSEAB)',
    stateBoardFull: 'Karnataka School Examination and Assessment Board (KSEAB)',
    regionalLanguage: 'Kannada',
    class10Note:
      'Karnataka SSLC follows KSEAB / DSERT syllabi combining Core Mathematics, Science, Social Science, English, and Kannada/Hindi.',
  },
  {
    id: 'mh',
    name: 'Maharashtra',
    region: 'West',
    stateBoardShort: 'Maharashtra SSC (MSBSHSE)',
    stateBoardFull: 'Maharashtra State Board of Secondary & Higher Secondary Education',
    regionalLanguage: 'Marathi',
    class10Note:
      'Maharashtra SSC Class 10 splits Mathematics into Algebra & Geometry and Science into Science & Technology Part 1 & Part 2.',
  },
  {
    id: 'kl',
    name: 'Kerala',
    region: 'South',
    stateBoardShort: 'Kerala SSLC (KBPE / SCERT)',
    stateBoardFull: 'Kerala Pareeksha Bhavan / SCERT Kerala',
    regionalLanguage: 'Malayalam',
    class10Note:
      'Kerala SSLC uses SCERT textbooks with activity-based learning across Physics, Chemistry, Biology, Maths, Social Science, and Languages.',
  },
  {
    id: 'up',
    name: 'Uttar Pradesh',
    region: 'North',
    stateBoardShort: 'UP Board (UPMSP)',
    stateBoardFull: 'Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP)',
    regionalLanguage: 'Hindi',
    class10Note: 'UPMSP Class 10 follows NCERT-aligned Hindi/English medium curricula.',
  },
  {
    id: 'wb',
    name: 'West Bengal',
    region: 'East',
    stateBoardShort: 'WBBSE (Madhyamik)',
    stateBoardFull: 'West Bengal Board of Secondary Education (WBBSE)',
    regionalLanguage: 'Bengali',
    class10Note:
      'West Bengal Madhyamik Class 10 covers Physical Science, Life Science, Mathematics, History, Geography, English, and First Language.',
  },
  {
    id: 'gj',
    name: 'Gujarat',
    region: 'West',
    stateBoardShort: 'GSEB (GSHSEB)',
    stateBoardFull: 'Gujarat Secondary and Higher Secondary Education Board',
    regionalLanguage: 'Gujarati',
    class10Note: 'GSEB Class 10 follows NCERT-aligned GCERT textbooks.',
  },
  {
    id: 'rj',
    name: 'Rajasthan',
    region: 'North',
    stateBoardShort: 'RBSE (BSER)',
    stateBoardFull: 'Board of Secondary Education, Rajasthan (Ajmer)',
    regionalLanguage: 'Hindi',
    class10Note: 'RBSE Class 10 follows NCERT-aligned textbooks across core subjects.',
  },
  {
    id: 'br',
    name: 'Bihar',
    region: 'East',
    stateBoardShort: 'BSEB',
    stateBoardFull: 'Bihar School Examination Board',
    regionalLanguage: 'Hindi',
    class10Note: 'BSEB Class 10 Matric covers SCERT/NCERT Maths, Science, Social Science, Hindi & English.',
  },
  {
    id: 'mp',
    name: 'Madhya Pradesh',
    region: 'Central',
    stateBoardShort: 'MPBSE',
    stateBoardFull: 'Board of Secondary Education, Madhya Pradesh',
    regionalLanguage: 'Hindi',
    class10Note: 'MPBSE Class 10 follows NCERT-aligned core textbooks.',
  },
  {
    id: 'pb',
    name: 'Punjab',
    region: 'North',
    stateBoardShort: 'PSEB',
    stateBoardFull: 'Punjab School Education Board',
    regionalLanguage: 'Punjabi',
    class10Note: 'PSEB Class 10 covers Maths, Science, Social Studies, Punjabi, Hindi & English.',
  },
  {
    id: 'hr',
    name: 'Haryana',
    region: 'North',
    stateBoardShort: 'HBSE (BSEH)',
    stateBoardFull: 'Board of School Education Haryana',
    regionalLanguage: 'Hindi',
    class10Note: 'HBSE Class 10 follows NCERT-aligned textbooks across core subjects.',
  },
  {
    id: 'od',
    name: 'Odisha',
    region: 'East',
    stateBoardShort: 'BSE Odisha',
    stateBoardFull: 'Board of Secondary Education, Odisha',
    regionalLanguage: 'Odia',
    class10Note: 'BSE Odisha HSC Class 10 covers Maths, General Science, Social Science & Odia.',
  },
  {
    id: 'as',
    name: 'Assam',
    region: 'Northeast',
    stateBoardShort: 'SEBA (ASSEB)',
    stateBoardFull: 'Assam State School Education Board (SEBA)',
    regionalLanguage: 'Assamese',
    class10Note: 'SEBA HSLC Class 10 covers General Maths, General Science, Social Science & English.',
  },
  {
    id: 'jh',
    name: 'Jharkhand',
    region: 'East',
    stateBoardShort: 'JAC',
    stateBoardFull: 'Jharkhand Academic Council',
    regionalLanguage: 'Hindi',
    class10Note: 'JAC Class 10 follows JCERT / NCERT core textbooks.',
  },
  {
    id: 'cg',
    name: 'Chhattisgarh',
    region: 'Central',
    stateBoardShort: 'CGBSE',
    stateBoardFull: 'Chhattisgarh Board of Secondary Education',
    regionalLanguage: 'Hindi',
    class10Note: 'CGBSE Class 10 follows SCERT Chhattisgarh syllabus.',
  },
  {
    id: 'uk',
    name: 'Uttarakhand',
    region: 'North',
    stateBoardShort: 'UBSE',
    stateBoardFull: 'Uttarakhand Board of School Education',
    regionalLanguage: 'Hindi',
    class10Note: 'UBSE Class 10 follows NCERT-aligned textbooks.',
  },
  {
    id: 'hp',
    name: 'Himachal Pradesh',
    region: 'North',
    stateBoardShort: 'HPBOSE',
    stateBoardFull: 'Himachal Pradesh Board of School Education',
    regionalLanguage: 'Hindi',
    class10Note: 'HPBOSE Class 10 follows NCERT-aligned textbooks.',
  },
  {
    id: 'ga',
    name: 'Goa',
    region: 'West',
    stateBoardShort: 'GBSHSE',
    stateBoardFull: 'Goa Board of Secondary and Higher Secondary Education',
    regionalLanguage: 'Konkani / Marathi',
    class10Note: 'GBSHSE SSC Class 10 follows NCERT-aligned core textbooks.',
  },
  {
    id: 'tr',
    name: 'Tripura',
    region: 'Northeast',
    stateBoardShort: 'TBSE',
    stateBoardFull: 'Tripura Board of Secondary Education',
    regionalLanguage: 'Bengali / Kokborok',
    class10Note: 'TBSE Madhyamik follows NCERT-aligned syllabus.',
  },
  {
    id: 'mn',
    name: 'Manipur',
    region: 'Northeast',
    stateBoardShort: 'BOSEM',
    stateBoardFull: 'Board of Secondary Education Manipur',
    regionalLanguage: 'Manipuri',
    class10Note: 'BOSEM HSLC covers Maths, Science, Social Science & English.',
  },
  {
    id: 'ml',
    name: 'Meghalaya',
    region: 'Northeast',
    stateBoardShort: 'MBOSE',
    stateBoardFull: 'Meghalaya Board of School Education',
    regionalLanguage: 'Khasi / Garo',
    class10Note: 'MBOSE SSLC covers Maths, Science, Social Science & English.',
  },
  {
    id: 'nl',
    name: 'Nagaland',
    region: 'Northeast',
    stateBoardShort: 'NBSE',
    stateBoardFull: 'Nagaland Board of School Education',
    regionalLanguage: 'English / Regional',
    class10Note: 'NBSE HSLC covers Maths, Science, Social Sciences & English.',
  },
  {
    id: 'mz',
    name: 'Mizoram',
    region: 'Northeast',
    stateBoardShort: 'MBSE',
    stateBoardFull: 'Mizoram Board of School Education',
    regionalLanguage: 'Mizo',
    class10Note: 'MBSE HSLC covers Maths, Science, Social Studies & English.',
  },
  {
    id: 'ar',
    name: 'Arunachal Pradesh',
    region: 'Northeast',
    stateBoardShort: 'CBSE / State SCERT',
    stateBoardFull: 'Directorate of School Education, Arunachal Pradesh (CBSE/NCERT)',
    regionalLanguage: 'Hindi / English',
    class10Note: 'Schools in Arunachal Pradesh follow the NCERT/CBSE Class 10 curriculum.',
  },
  {
    id: 'sk',
    name: 'Sikkim',
    region: 'Northeast',
    stateBoardShort: 'CBSE / Sikkim SCERT',
    stateBoardFull: 'Sikkim Board / CBSE-Affiliated State Schools',
    regionalLanguage: 'Nepali / Bhutia / Lepcha',
    class10Note: 'Sikkim schools follow NCERT/CBSE frameworks across Classes 1–10.',
  },
  {
    id: 'dl',
    name: 'Delhi (NCT)',
    region: 'Union Territory',
    stateBoardShort: 'DBSE / CBSE',
    stateBoardFull: 'Delhi Board of School Education & CBSE (NCERT)',
    regionalLanguage: 'Hindi',
    class10Note: 'Delhi schools primarily follow CBSE (NCERT) and DBSE competency frameworks.',
  },
  {
    id: 'jk',
    name: 'Jammu & Kashmir',
    region: 'Union Territory',
    stateBoardShort: 'JKBOSE',
    stateBoardFull: 'Jammu and Kashmir Board of School Education',
    regionalLanguage: 'Urdu / Kashmiri / Dogri',
    class10Note: 'JKBOSE Class 10 follows NCERT-aligned textbooks across core subjects.',
  },
  {
    id: 'py',
    name: 'Puducherry',
    region: 'Union Territory',
    stateBoardShort: 'TN / AP / KL / CBSE',
    stateBoardFull: 'Directorate of School Education, Puducherry (Region-aligned)',
    regionalLanguage: 'Tamil / Telugu / Malayalam',
    class10Note: 'Puducherry regions align with TN, AP (Yanam), Kerala (Mahe), or CBSE boards.',
  },
  {
    id: 'ch',
    name: 'Chandigarh',
    region: 'Union Territory',
    stateBoardShort: 'CBSE (NCERT)',
    stateBoardFull: 'Chandigarh Education Department (CBSE/NCERT)',
    regionalLanguage: 'Hindi / Punjabi',
    class10Note: 'Chandigarh schools follow NCERT/CBSE syllabi from Class 1 to Class 10.',
  },
  {
    id: 'la',
    name: 'Ladakh',
    region: 'Union Territory',
    stateBoardShort: 'CBSE / JKBOSE',
    stateBoardFull: 'Ladakh School Education (CBSE / NCERT)',
    regionalLanguage: 'Ladakhi / Hindi / Urdu',
    class10Note: 'Ladakh schools follow NCERT/CBSE guidelines.',
  },
  {
    id: 'an',
    name: 'Andaman & Nicobar Islands',
    region: 'Union Territory',
    stateBoardShort: 'CBSE (NCERT)',
    stateBoardFull: 'Andaman & Nicobar Administration Schools (CBSE)',
    regionalLanguage: 'Hindi / Bengali / Tamil',
    class10Note: 'Schools follow CBSE / NCERT curriculum.',
  },
  {
    id: 'dn',
    name: 'Dadra & Nagar Haveli and Daman & Diu',
    region: 'Union Territory',
    stateBoardShort: 'GSEB / CBSE',
    stateBoardFull: 'UT School Education (GSEB & CBSE aligned)',
    regionalLanguage: 'Gujarati / Marathi / Hindi',
    class10Note: 'Schools align with GSEB or CBSE Class 10 standards.',
  },
  {
    id: 'ld',
    name: 'Lakshadweep',
    region: 'Union Territory',
    stateBoardShort: 'Kerala SCERT / CBSE',
    stateBoardFull: 'Lakshadweep Directorate of Education (Kerala/CBSE)',
    regionalLanguage: 'Malayalam',
    class10Note: 'Schools align with Kerala SCERT or CBSE curricula.',
  },
];

const PRIMARY_SUBJECTS: ClassLevelOption['subjects'] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    tutorSubject: 'Maths',
    focus: 'Numbers, place value, addition/subtraction, multiplication, division & shapes',
  },
  {
    id: 'evs',
    name: 'Environmental Studies (EVS / Science)',
    tutorSubject: 'Biological Science',
    focus: 'Plants, animals, water, nutrition, family, neighborhood & healthy habits',
  },
  {
    id: 'english',
    name: 'English',
    tutorSubject: 'English',
    focus: 'Reading comprehension, everyday vocabulary, phonics & sentence formation',
  },
  {
    id: 'regional',
    name: 'Hindi / Telugu (Language)',
    tutorSubject: 'Hindi',
    focus: 'Varna/letters, matras, short stories & foundational reading skills',
  },
];

const MIDDLE_SUBJECTS: ClassLevelOption['subjects'] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    tutorSubject: 'Maths',
    focus: 'Integers, fractions, decimals, ratios, linear equations, geometry & mensuration',
  },
  {
    id: 'science',
    name: 'Science (Physics, Chemistry & Biology)',
    tutorSubject: 'Physical Science',
    focus: 'Motion, light, acids & bases, cells, nutrition, electricity & microorganisms',
  },
  {
    id: 'social-studies',
    name: 'Social Science',
    tutorSubject: 'Social Studies',
    focus: 'Our environment, Indian history, civics, equality & local governance',
  },
  {
    id: 'english',
    name: 'English',
    tutorSubject: 'English',
    focus: 'Tenses, parts of speech, paragraph writing & literature comprehension',
  },
  {
    id: 'telugu',
    name: 'Telugu',
    tutorSubject: 'Telugu',
    focus: 'పదజాలం, ప్రాథమిక వ్యాకరణం, పద్యభావం మరియు రచనా నైపుణ్యాలు',
  },
  {
    id: 'hindi',
    name: 'Hindi',
    tutorSubject: 'Hindi',
    focus: 'संज्ञा, सर्वनाम, विशेषण, क्रिया, मुहावरे एवं गद्य-पद्य समझ',
  },
];

const SECONDARY_SUBJECTS: ClassLevelOption['subjects'] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    tutorSubject: 'Maths',
    focus: 'Algebra, coordinate geometry, triangles, trigonometry, statistics & probability',
  },
  {
    id: 'physical-science',
    name: 'Physical Science (Physics & Chemistry)',
    tutorSubject: 'Physical Science',
    focus: 'Optics, electricity, electromagnetism, chemical equations, acids-bases & carbon',
  },
  {
    id: 'biological-science',
    name: 'Biological Science',
    tutorSubject: 'Biological Science',
    focus: 'Nutrition, respiration, circulation, excretion, coordination & heredity',
  },
  {
    id: 'english',
    name: 'English',
    tutorSubject: 'English',
    focus: 'Active/passive voice, reported speech, conditionals, essays & letters',
  },
  {
    id: 'telugu',
    name: 'Telugu (తెలుగు)',
    tutorSubject: 'Telugu',
    focus: 'సంధులు, సమాసాలు, అలంకారాలు, ఛందస్సు మరియు పద్య-గద్య వ్యాఖ్యానం',
  },
  {
    id: 'hindi',
    name: 'Hindi (हिन्दी)',
    tutorSubject: 'Hindi',
    focus: 'संधि, समास, उपसर्ग-प्रत्यय, वाच्य, मुहावरे तथा औपचारिक लेखन',
  },
  {
    id: 'social-studies',
    name: 'Social Studies',
    tutorSubject: 'Social Studies',
    focus: 'Indian geography, modern world/Indian history, constitution & economics',
  },
];

export const CLASS_LEVELS: ClassLevelOption[] = [
  { classNum: 1, label: 'Class 1', stage: 'Primary (Classes 1–5)', subjects: PRIMARY_SUBJECTS },
  { classNum: 2, label: 'Class 2', stage: 'Primary (Classes 1–5)', subjects: PRIMARY_SUBJECTS },
  { classNum: 3, label: 'Class 3', stage: 'Primary (Classes 1–5)', subjects: PRIMARY_SUBJECTS },
  { classNum: 4, label: 'Class 4', stage: 'Primary (Classes 1–5)', subjects: PRIMARY_SUBJECTS },
  { classNum: 5, label: 'Class 5', stage: 'Primary (Classes 1–5)', subjects: PRIMARY_SUBJECTS },
  { classNum: 6, label: 'Class 6', stage: 'Middle (Classes 6–8)', subjects: MIDDLE_SUBJECTS },
  { classNum: 7, label: 'Class 7', stage: 'Middle (Classes 6–8)', subjects: MIDDLE_SUBJECTS },
  { classNum: 8, label: 'Class 8', stage: 'Middle (Classes 6–8)', subjects: MIDDLE_SUBJECTS },
  { classNum: 9, label: 'Class 9', stage: 'Secondary (Classes 9–10)', subjects: SECONDARY_SUBJECTS },
  { classNum: 10, label: 'Class 10', stage: 'Secondary (Classes 9–10)', subjects: SECONDARY_SUBJECTS },
];

export const CURRICULUM_LESSONS: CurriculumLesson[] = [
  // Primary (Classes 1–5) Core Concept Lessons
  {
    id: 'cur-p15-math-numbers',
    classLevels: [1, 2, 3, 4, 5],
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    tutorSubject: 'Maths',
    boardFocus: 'all',
    boardBadge: 'Foundational Core (Classes 1–5)',
    chapterNumber: 'Core Unit 1',
    title: 'Place Value, Operations & Everyday Fractions',
    easyExplanation:
      'Numbers follow a base-10 place value system where each step left multiplies value by 10 (Ones, Tens, Hundreds, Thousands). Fractions represent equal parts of one whole.',
    definitions: [
      { term: 'Place Value', definition: 'The value of a digit based on its position in a number (e.g., 5 in 540 means 500).' },
      { term: 'Fraction (p/q)', definition: 'A part of a whole: numerator (top) counts chosen parts; denominator (bottom) counts total equal parts.' },
    ],
    formulas: [
      'Perimeter of Rectangle = 2 × (Length + Breadth)',
      'Area of Rectangle = Length × Breadth',
      '1 Kilogram = 1000 Grams · 1 Metre = 100 Centimetres',
    ],
    importantQA: [
      {
        question: 'What is the place value of 7 in 4,782?',
        answer: '7 is in the Hundreds place, so its place value is 7 × 100 = 700.',
      },
      {
        question: 'If a pizza is cut into 8 equal slices and you eat 3, what fraction remains?',
        answer: '5 out of 8 slices remain, so 5/8 of the pizza is left.',
      },
    ],
    summary:
      'Understanding place value, times tables, and equal parts makes multi-digit arithmetic and measurement effortless.',
    everydayExample:
      'Counting currency notes (₹100, ₹10, ₹1 coins) directly uses Hundreds, Tens, and Ones place values.',
    aiPrompt: 'Teach place value and fractions simply with 3 fun practice examples for Primary school.',
  },
  {
    id: 'cur-p15-evs-plants-water',
    classLevels: [1, 2, 3, 4, 5],
    subjectId: 'evs',
    subjectName: 'Environmental Studies (EVS / Science)',
    tutorSubject: 'Biological Science',
    boardFocus: 'all',
    boardBadge: 'Foundational Core (Classes 1–5)',
    chapterNumber: 'Core Unit 2',
    title: 'Plants Around Us, Food & Water Cycle',
    easyExplanation:
      'Green plants make their own food using sunlight, water, and air. Water continuously moves in nature through evaporation, condensation, and rain.',
    definitions: [
      { term: 'Evaporation', definition: 'Water changing from liquid into invisible water vapour when warmed by the sun.' },
      { term: 'Condensation', definition: 'Water vapour cooling high in the sky to form tiny droplets that become clouds.' },
    ],
    formulas: ['Sun heats water → Evaporation → Cloud formation (Condensation) → Rain (Precipitation)'],
    importantQA: [
      {
        question: 'Why are roots important to a plant?',
        answer: 'Roots hold the plant firmly in soil and absorb water and minerals needed to grow.',
      },
      {
        question: 'Name two ways students can save water at home.',
        answer: 'Turn off taps tightly while brushing teeth and fix leaking pipes promptly.',
      },
    ],
    summary:
      'Plants support all life with food and oxygen, and protecting clean water keeps ecosystems healthy.',
    everydayExample:
      'Steam rising from hot milk and droplets forming on a cold steel lid show evaporation and condensation.',
    aiPrompt: 'Explain the water cycle and parts of a plant in simple language for Class 4 students.',
  },
  {
    id: 'cur-p15-eng-sentences',
    classLevels: [1, 2, 3, 4, 5],
    subjectId: 'english',
    subjectName: 'English',
    tutorSubject: 'English',
    boardFocus: 'all',
    boardBadge: 'Foundational Core (Classes 1–5)',
    chapterNumber: 'Core Unit 1',
    title: 'Nouns, Action Verbs & Clear Sentences',
    easyExplanation:
      'Every complete sentence starts with a capital letter, ends with punctuation, and connects a naming word (Noun) with an action word (Verb).',
    definitions: [
      { term: 'Noun', definition: 'A word that names a person, place, animal, or thing (e.g., teacher, Hyderabad, book).' },
      { term: 'Verb', definition: 'An action or state word telling what the subject does (e.g., reads, runs, learns).' },
    ],
    formulas: ['Complete Sentence = Capital Letter + Subject + Verb + End Mark (. ? !)'],
    importantQA: [
      {
        question: 'Identify the noun and verb in: "Asha writes neatly."',
        answer: 'Asha is the noun (person), writes is the verb (action).',
      },
    ],
    summary:
      'Combining clear nouns, verbs, and describing words (adjectives) builds confident reading and speaking.',
    everydayExample:
      'Writing a short 3-sentence thank-you note to a friend uses proper nouns, verbs, and punctuation.',
    aiPrompt: 'Give 5 easy English grammar examples of nouns, verbs, and adjectives for primary students.',
  },

  // Middle School (Classes 6–8) Core Lessons
  {
    id: 'cur-m68-math-algebra',
    classLevels: [6, 7, 8],
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    tutorSubject: 'Maths',
    boardFocus: 'all',
    boardBadge: 'NCERT / State Middle Core',
    chapterNumber: 'Core Unit 1',
    title: 'Integers, Algebraic Expressions & Linear Equations',
    easyExplanation:
      'Algebra uses letters like x and y to represent unknown numbers. A linear equation balances two expressions—whatever operation you do to one side, do to the other side to keep it balanced.',
    definitions: [
      { term: 'Variable', definition: 'A symbol (such as x or n) whose numerical value can vary across problems.' },
      { term: 'Linear Equation', definition: 'An algebraic equation where the highest power of the variable is 1, e.g. 2x + 3 = 11.' },
    ],
    formulas: [
      '(a + b)² = a² + 2ab + b²',
      '(a − b)² = a² − 2ab + b²',
      'a² − b² = (a + b)(a − b)',
    ],
    importantQA: [
      {
        question: 'Solve for x: 3x − 5 = 16.',
        answer: 'Add 5 to both sides: 3x = 21. Divide both sides by 3: x = 7.',
      },
      {
        question: 'What is (−4) × (−6)?',
        answer: 'Multiplying two negative integers gives a positive integer: +24.',
      },
    ],
    summary:
      'Middle-school algebra builds the bridge from arithmetic numbers to Class 9–10 equations and functions.',
    everydayExample:
      'If 2 identical notebooks plus a ₹10 pen cost ₹90 total, solving 2x + 10 = 90 tells you each notebook costs ₹40.',
    aiPrompt: 'Explain linear equations in one variable step by step with 3 middle-school word problems.',
  },
  {
    id: 'cur-m68-sci-force-cells',
    classLevels: [6, 7, 8],
    subjectId: 'science',
    subjectName: 'Science (Physics, Chemistry & Biology)',
    tutorSubject: 'Physical Science',
    boardFocus: 'all',
    boardBadge: 'NCERT / State Middle Core',
    chapterNumber: 'Core Unit 2',
    title: 'Force, Pressure, Physical vs Chemical Changes & Cells',
    easyExplanation:
      'A force is a push or pull that can change motion or shape. Pressure spreads force over area. Living things are built from microscopic units called cells.',
    definitions: [
      { term: 'Pressure', definition: 'Force acting perpendicularly per unit surface area (Pressure = Force ÷ Area).' },
      { term: 'Cell', definition: 'The basic structural and functional unit of all living organisms.' },
    ],
    formulas: [
      'Pressure (Pa) = Force (N) ÷ Area (m²)',
      'Speed = Distance ÷ Time',
    ],
    importantQA: [
      {
        question: 'Why do school bags have wide straps instead of thin strings?',
        answer: 'Wider straps increase contact area, reducing pressure on your shoulders for the same bag weight.',
      },
      {
        question: 'Give one difference between physical change and chemical change.',
        answer: 'In a physical change (melting ice), no new substance forms; in a chemical change (burning paper), new substances form.',
      },
    ],
    summary:
      'Force, pressure, chemical reactions, and cell biology form the foundation of Class 9–10 Physics, Chemistry, and Biology.',
    everydayExample:
      'Cutting vegetables with a sharp knife concentrates force on a tiny edge area, creating high pressure for an easy cut.',
    aiPrompt: 'Explain Force vs Pressure and Plant Cell vs Animal Cell clearly for Classes 6–8.',
  },
  {
    id: 'cur-m68-soc-civics',
    classLevels: [6, 7, 8],
    subjectId: 'social-studies',
    subjectName: 'Social Science',
    tutorSubject: 'Social Studies',
    boardFocus: 'all',
    boardBadge: 'NCERT / State Middle Core',
    chapterNumber: 'Core Unit 3',
    title: 'Indian Constitution, Local Government & Our Environment',
    easyExplanation:
      'India governs itself through a written Constitution protecting equality and fundamental rights, with local democracy through Gram Panchayats and Municipalities.',
    definitions: [
      { term: 'Democracy', definition: 'A system of government where citizens elect representatives and hold equal rights under law.' },
      { term: 'Panchayati Raj', definition: 'Three-tier rural self-government enabling villages to manage local roads, water, and schools.' },
    ],
    formulas: ['3 Tiers of Government: Union (Centre) · State Government · Local Self-Government'],
    importantQA: [
      {
        question: 'Why does a democracy need a Constitution?',
        answer: 'It defines citizens’ rights, limits government power, and ensures fair rules apply equally to everyone.',
      },
    ],
    summary:
      'Understanding democracy, geography, and historical change prepares students to participate thoughtfully in society.',
    everydayExample:
      'Municipal street-lighting and clean neighborhood parks are managed by locally elected ward councillors.',
    aiPrompt: 'Explain Fundamental Rights in the Indian Constitution in simple words for Class 8.',
  },

  // Class 9 Core Lessons
  {
    id: 'cur-9-phy-motion',
    classLevels: [9],
    subjectId: 'physical-science',
    subjectName: 'Physical Science (Physics & Chemistry)',
    tutorSubject: 'Physical Science',
    boardFocus: 'all',
    boardBadge: 'Class 9 NCERT / State Core',
    chapterNumber: 'Chapter 1',
    title: 'Laws of Motion, Velocity & Acceleration',
    easyExplanation:
      'Speed tells how fast distance changes, whereas velocity includes direction. Newton’s three laws connect forces to acceleration and momentum.',
    definitions: [
      { term: 'Acceleration (a)', definition: 'Rate of change of velocity per unit time, measured in m/s².' },
      { term: 'Inertia', definition: 'Natural tendency of an object to resist any change in its state of rest or uniform motion.' },
    ],
    formulas: [
      'v = u + at',
      's = ut + ½at²',
      'v² − u² = 2as',
      'F = m × a',
    ],
    importantQA: [
      {
        question: 'Why do passengers lean forward when a moving bus brakes suddenly?',
        answer: 'Due to inertia of motion, the upper body tends to keep moving forward while feet stop with the bus floor.',
      },
    ],
    summary:
      'The three kinematic equations and Newton’s Second Law (F = ma) solve nearly every Class 9 mechanics problem.',
    everydayExample:
      'Seatbelts apply a controlled opposing force to safely overcome inertia during sudden stops.',
    aiPrompt: 'Derive the three equations of motion and solve 2 Class 9 numericals step by step.',
  },
  {
    id: 'cur-9-math-lines',
    classLevels: [9],
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    tutorSubject: 'Maths',
    boardFocus: 'all',
    boardBadge: 'Class 9 NCERT / State Core',
    chapterNumber: 'Chapter 2',
    title: 'Polynomials, Lines, Angles & Congruence',
    easyExplanation:
      'Polynomials combine constants and non-negative integer powers of variables. Congruence proves two triangles have identical size and shape.',
    definitions: [
      { term: 'Zero of a Polynomial', definition: 'Any value c for which polynomial p(c) evaluates to 0.' },
      { term: 'Congruent Triangles', definition: 'Triangles with identical corresponding sides and angles (SAS, ASA, SSS, RHS).' },
    ],
    formulas: [
      'Angle Sum of Triangle = 180°',
      'Exterior Angle = Sum of two opposite interior angles',
      'Remainder Theorem: p(x) divided by (x − a) leaves remainder p(a)',
    ],
    importantQA: [
      {
        question: 'If two angles of a triangle are 55° and 65°, find the third angle.',
        answer: 'Third angle = 180° − (55° + 65°) = 60°.',
      },
    ],
    summary:
      'Mastery of triangle congruence rules and polynomial identities builds speed for Class 10 board proofs.',
    everydayExample:
      'Bridge trusses use rigid triangular shapes because fixed side lengths (SSS) prevent deformation.',
    aiPrompt: 'Explain SAS, ASA, SSS, and RHS triangle congruence rules with simple Class 9 proofs.',
  },

  // Class 10 Core + Board-Aligned Chapters
  {
    id: 'edu-math-ch1',
    classLevels: [10],
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    tutorSubject: 'Maths',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / AP SSC / TS SSC / ICSE',
    chapterNumber: 'Chapter 1',
    title: 'Real Numbers & Fundamental Theorem of Arithmetic',
    easyExplanation:
      'Every composite number breaks down uniquely into prime factors. Prime factorization lets us find HCF and LCM reliably and prove why √2 and √3 are irrational.',
    definitions: [
      { term: 'Fundamental Theorem of Arithmetic', definition: 'Every composite number can be factorized uniquely as a product of primes, ignoring order.' },
      { term: 'Irrational Number', definition: 'A real number that cannot be expressed as p/q where p, q are integers and q ≠ 0.' },
    ],
    formulas: [
      'HCF(a, b) × LCM(a, b) = a × b',
      'Terminating decimal condition: denominator q = 2ⁿ × 5ᵐ (in lowest form)',
    ],
    importantQA: [
      {
        question: 'Find HCF and LCM of 12, 15, and 21 using prime factorization.',
        answer: '12 = 2²×3, 15 = 3×5, 21 = 3×7 → HCF = 3, LCM = 2²×3×5×7 = 420.',
      },
      {
        question: 'Why does 6ⁿ never end with digit 0 for any natural number n?',
        answer: 'Ending in 0 requires prime factor 5, while 6ⁿ = (2×3)ⁿ contains only primes 2 and 3.',
      },
    ],
    summary:
      'Express prime factors with exponents before picking lowest powers for HCF and highest powers for LCM.',
    everydayExample:
      'Finding when two traffic lights blinking every 12s and 18s blink together again uses LCM(12, 18) = 36s.',
    aiPrompt: 'Explain how to prove √3 is irrational step by step for Class 10 Board exams.',
  },
  {
    id: 'edu-math-ch4',
    classLevels: [10],
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    tutorSubject: 'Maths',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / AP SSC / TS SSC / ICSE',
    chapterNumber: 'Chapter 4',
    title: 'Quadratic Equations & Nature of Roots',
    easyExplanation:
      'Any second-degree equation ax² + bx + c = 0 (a ≠ 0) describes a parabolic relationship and can have two distinct, two equal, or zero real roots depending on the discriminant.',
    definitions: [
      { term: 'Discriminant (D)', definition: 'D = b² − 4ac; it immediately reveals whether roots are real, equal, or non-real.' },
      { term: 'Root of Equation', definition: 'A value of x that satisfies ax² + bx + c = 0.' },
    ],
    formulas: [
      'x = (−b ± √(b² − 4ac)) / (2a)',
      'D = b² − 4ac (D > 0 distinct real · D = 0 equal real · D < 0 no real roots)',
    ],
    importantQA: [
      {
        question: 'For what value of k does 2x² + kx + 3 = 0 have two equal roots?',
        answer: 'Set D = k² − 4(2)(3) = 0 → k² = 24 → k = ±2√6.',
      },
    ],
    summary:
      'State the discriminant D explicitly first in board problems before solving or comparing root conditions.',
    everydayExample:
      'Designing a rectangular garden whose area is fixed while perimeter varies creates a quadratic equation for width.',
    aiPrompt: 'Solve a Class 10 quadratic equation word problem about train speed step by step.',
  },
  {
    id: 'edu-math-ch8',
    classLevels: [10],
    subjectId: 'mathematics',
    subjectName: 'Mathematics',
    tutorSubject: 'Maths',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / AP SSC / TS SSC / ICSE',
    chapterNumber: 'Chapter 8',
    title: 'Introduction to Trigonometry & Identities',
    easyExplanation:
      'Trigonometric ratios link acute angles of a right-angled triangle to side ratios, enabling us to measure tall buildings, trees, and shadows indirectly.',
    definitions: [
      { term: 'sin θ & cos θ', definition: 'sin θ = Opposite / Hypotenuse; cos θ = Adjacent / Hypotenuse.' },
      { term: 'Trigonometric Identity', definition: 'An equation involving trig ratios that holds true for every valid angle θ.' },
    ],
    formulas: [
      'sin²θ + cos²θ = 1',
      '1 + tan²θ = sec²θ',
      '1 + cot²θ = cosec²θ',
      'tan θ = sin θ / cos θ',
    ],
    importantQA: [
      {
        question: 'Evaluate sin 60° cos 30° + sin 30° cos 60°.',
        answer: '(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1.',
      },
    ],
    summary:
      'Convert sec, cosec, tan, and cot into sin and cos whenever simplifying tricky proof identities.',
    everydayExample:
      'Surveyors measure tower heights using angle of elevation and a ground distance without climbing.',
    aiPrompt: 'Teach an easy memory method for the Class 10 trigonometric values table (0° to 90°).',
  },
  {
    id: 'edu-phy-ch1',
    classLevels: [10],
    subjectId: 'physical-science',
    subjectName: 'Physical Science (Physics & Chemistry)',
    tutorSubject: 'Physical Science',
    boardFocus: 'ap-ts-ssc',
    boardBadge: 'Class 10 · AP SSC / TS SSC / CBSE / ICSE',
    chapterNumber: 'Physics Unit 1',
    title: 'Refraction of Light, Lenses & Sign Convention',
    easyExplanation:
      'Light bends whenever it crosses from one medium into another because its speed changes. Convex lenses converge rays while concave lenses diverge them.',
    definitions: [
      { term: 'Refractive Index (n)', definition: 'Ratio of speed of light in vacuum (c) to speed of light in the medium (v): n = c / v.' },
      { term: 'Dioptre (D)', definition: 'SI unit of power of a lens whose focal length is 1 metre (P = 1/f).' },
    ],
    formulas: [
      'Snell’s Law: n₁ sin i = n₂ sin r',
      'Lens Formula: 1/f = 1/v − 1/u',
      'Power P = 1 / f (in metres)',
    ],
    importantQA: [
      {
        question: 'Find the power of a convex lens of focal length +25 cm.',
        answer: 'f = +0.25 m → P = 1 / 0.25 = +4 D.',
      },
    ],
    summary:
      'Always convert focal length to metres before finding dioptres and double-check Cartesian signs for u, v, and f.',
    everydayExample:
      'Eyeglasses use convex lenses to fix farsightedness and concave lenses to fix nearsightedness.',
    aiPrompt: 'Explain convex vs concave lens ray diagrams and sign convention clearly for Class 10.',
  },
  {
    id: 'edu-phy-ch2',
    classLevels: [10],
    subjectId: 'physical-science',
    subjectName: 'Physical Science (Physics & Chemistry)',
    tutorSubject: 'Physical Science',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / AP SSC / TS SSC / ICSE',
    chapterNumber: 'Physics Unit 2',
    title: 'Electricity, Ohm’s Law & Household Circuits',
    easyExplanation:
      'Voltage pushes electric current through a circuit, while resistance opposes it. Home appliances are wired in parallel so each gets full voltage and works independently.',
    definitions: [
      { term: 'Ohm’s Law', definition: 'At constant temperature, current through a conductor is directly proportional to potential difference (V = I × R).' },
      { term: '1 Kilowatt-hour (kWh)', definition: 'Commercial unit of electrical energy equal to 3.6 × 10⁶ Joules.' },
    ],
    formulas: [
      'V = I × R',
      'Series: R = R₁ + R₂ + ... · Parallel: 1/R = 1/R₁ + 1/R₂ + ...',
      'Power P = V × I = I²R = V²/R',
    ],
    importantQA: [
      {
        question: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. Find equivalent resistance.',
        answer: '1/R = 1/6 + 1/3 = 3/6 = 1/2 → R = 2 Ω.',
      },
    ],
    summary:
      'Write given values with SI units first (V, A, Ω) before substituting into circuit or energy equations.',
    everydayExample:
      'Parallel wiring lets you switch off your bedroom fan without turning off the kitchen refrigerator.',
    aiPrompt: 'Compare series and parallel circuits and solve a Class 10 equivalent resistance numerical.',
  },
  {
    id: 'edu-phy-ch3',
    classLevels: [10],
    subjectId: 'physical-science',
    subjectName: 'Physical Science (Physics & Chemistry)',
    tutorSubject: 'Physical Science',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / AP SSC / TS SSC / ICSE',
    chapterNumber: 'Chemistry Unit 1',
    title: 'Acids, Bases, Salts & pH Scale',
    easyExplanation:
      'Acids produce H⁺(aq) ions and bases produce OH⁻(aq) ions in water. Mixing them neutralizes both into salt and water.',
    definitions: [
      { term: 'pH Scale', definition: '0–14 scale measuring H⁺ ion concentration; 7 is neutral, <7 acidic, >7 basic.' },
      { term: 'Water of Crystallization', definition: 'Fixed number of water molecules chemically bound in one salt crystal (e.g., CuSO₄·5H₂O).' },
    ],
    formulas: [
      'Acid + Base → Salt + Water',
      'Baking Soda: NaHCO₃ · Plaster of Paris: CaSO₄·½H₂O',
    ],
    importantQA: [
      {
        question: 'Why should Plaster of Paris be stored in a moisture-proof container?',
        answer: 'Moisture turns CaSO₄·½H₂O into hard gypsum (CaSO₄·2H₂O), making it unusable for setting.',
      },
    ],
    summary:
      'Remember common chemical names, formulas, and industrial uses of Baking Soda, Washing Soda, and Bleaching Powder.',
    everydayExample:
      'Mild antacids neutralize excess stomach hydrochloric acid, and toothpaste gently neutralizes mouth acids.',
    aiPrompt: 'Explain the pH scale in daily life and key Class 10 salt formulas clearly.',
  },
  {
    id: 'edu-bio-ch1',
    classLevels: [10],
    subjectId: 'biological-science',
    subjectName: 'Biological Science',
    tutorSubject: 'Biological Science',
    boardFocus: 'ap-ts-ssc',
    boardBadge: 'Class 10 · AP SSC / TS SSC / CBSE / ICSE',
    chapterNumber: 'Biology Unit 1',
    title: 'Life Processes: Nutrition & Respiration',
    easyExplanation:
      'Green plants capture light energy to synthesize glucose (photosynthesis), while cells break down glucose during respiration to power life with ATP.',
    definitions: [
      { term: 'Photosynthesis', definition: 'Process by which green plants convert CO₂ and H₂O into glucose using sunlight and chlorophyll.' },
      { term: 'ATP', definition: 'Adenosine Triphosphate — the immediate energy currency of living cells.' },
    ],
    formulas: [
      '6CO₂ + 6H₂O —(Sunlight / Chlorophyll)→ C₆H₁₂O₆ + 6O₂',
      'Aerobic respiration: ~36–38 ATP · Anaerobic (yeast/muscle): 2 ATP',
    ],
    importantQA: [
      {
        question: 'Compare aerobic and anaerobic respiration in two key points.',
        answer: 'Aerobic requires oxygen and yields 36–38 ATP completely; anaerobic needs no oxygen and yields only 2 ATP.',
      },
    ],
    summary:
      'Know the balanced photosynthesis equation, human digestive enzymes, and labeled diagrams of stomata and alveoli.',
    everydayExample:
      'Muscle cramps after sudden sprinting occur because temporary anaerobic respiration builds up lactic acid.',
    aiPrompt: 'Explain photosynthesis light/dark reactions and human digestion simply for Class 10.',
  },
  {
    id: 'edu-bio-ch2',
    classLevels: [10],
    subjectId: 'biological-science',
    subjectName: 'Biological Science',
    tutorSubject: 'Biological Science',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / AP SSC / TS SSC / ICSE',
    chapterNumber: 'Biology Unit 2',
    title: 'Transportation, Excretion & Coordination',
    easyExplanation:
      'Human double circulation keeps oxygen-rich blood separate from oxygen-poor blood, while millions of kidney nephrons filter urea and balance body water.',
    definitions: [
      { term: 'Double Circulation', definition: 'Blood passes through the heart twice in one complete body cycle (pulmonary + systemic).' },
      { term: 'Nephron', definition: 'Microscopic structural and functional filtration unit inside each kidney.' },
    ],
    formulas: [
      'Xylem → Water & minerals upward (Transpiration pull)',
      'Phloem → Prepared food bidirectionally (Translocation)',
    ],
    importantQA: [
      {
        question: 'Why are left ventricle walls thicker than right ventricle walls?',
        answer: 'The left ventricle pumps blood under high pressure to the entire body, whereas the right ventricle pumps only to nearby lungs.',
      },
    ],
    summary:
      'Draw crisp labeled sketches of the human heart and nephron and memorize xylem vs phloem differences.',
    everydayExample:
      'Measuring blood pressure (normal ~120/80 mmHg) checks systolic pumping and diastolic resting arterial pressure.',
    aiPrompt: 'Explain human double circulation and nephron urine formation step by step.',
  },
  {
    id: 'edu-eng-ch1',
    classLevels: [10],
    subjectId: 'english',
    subjectName: 'English',
    tutorSubject: 'English',
    boardFocus: 'all',
    boardBadge: 'Class 10 · All Boards',
    chapterNumber: 'Grammar Unit 1',
    title: 'Active/Passive Voice, Reported Speech & Conditionals',
    easyExplanation:
      'Active voice highlights who performs an action; Passive voice highlights the receiver of the action. Reported speech shifts verb tenses and time words cleanly.',
    definitions: [
      { term: 'Passive Structure', definition: 'Object + appropriate "be" auxiliary + Past Participle (V3) + by + Subject.' },
      { term: 'Reported Speech', definition: 'Expressing someone’s exact words indirectly without quotation marks.' },
    ],
    formulas: [
      'Direct "now / today" → Indirect "then / that day"',
      'First Conditional: If + Present Simple, will + Base Verb',
    ],
    importantQA: [
      {
        question: 'Convert to passive voice: "The students planted twenty saplings."',
        answer: 'Twenty saplings were planted by the students.',
      },
    ],
    summary:
      'Check singular/plural agreement on the new passive subject before selecting "is/was/are/were".',
    everydayExample:
      'News headlines often use passive voice ("Solar roof installed at school") to spotlight the event.',
    aiPrompt: 'Give 5 solved Class 10 grammar transformations on voice and reported speech.',
  },
  {
    id: 'edu-tel-ch1',
    classLevels: [10],
    subjectId: 'telugu',
    subjectName: 'Telugu (తెలుగు)',
    tutorSubject: 'Telugu',
    boardFocus: 'ap-ts-ssc',
    boardBadge: 'AP SSC & Telangana SSC · తెలుగు',
    chapterNumber: 'వ్యాకరణం 1',
    title: 'సంధులు, సమాసాలు, అలంకారాలు & ఛందస్సు',
    easyExplanation:
      'తెలుగు వ్యాకరణంలో సవర్ణదీర్ఘ, గుణ, యణాదేశ సంధులు మరియు తత్పురుష, ద్వంద్వ, ద్విగు సమాసాలతో పాటు ఉత్పలమాల, చంపకమాల పద్య లక్షణాలు పరీక్షల్లో ప్రధానంగా వస్తాయి.',
    definitions: [
      { term: 'సవర్ణదీర్ఘ సంధి', definition: 'అ, ఇ, ఉ, ఋ లకు సవర్ణమైన అచ్చులు పరమైతే దీర్ఘం ఏకాదేశమవుతుంది (రామ + ఆలయం = రామాలయం).' },
      { term: 'ద్విగు సమాసం', definition: 'సంఖ్యావాచకం పూర్వపదంగా కలిగిన సమాసం (మూడు లోకాలు = త్రిలోకాలు).' },
    ],
    formulas: [
      'ఉత్పలమాల గణాలు: భ, ర, న, భ, భ, ర, వ (20 అక్షరాలు · యతి 10)',
      'చంపకమాల గణాలు: న, జ, భ, జ, జ, జ, ర (21 అక్షరాలు · యతి 11)',
    ],
    importantQA: [
      {
        question: '"విద్యాలయం" పదాన్ని విడదీసి సంధి పేరు రాయండి.',
        answer: 'విద్య + ఆలయం = విద్యాలయం (సవర్ణదీర్ఘ సంధి).',
      },
    ],
    summary:
      'పదాన్ని ముందుగా విడదీసి పూర్వపద చివరి అచ్చును గుర్తిస్తే సంధి పేరు తప్పు లేకుండా రాయవచ్చు.',
    everydayExample:
      'రోజువారీ పత్రికల్లో కనిపించే "ప్రజాస్వామ్యం", "విద్యాలయం" వంటి పదాలు సంధి-సమాస నియమాలతోనే ఏర్పడతాయి.',
    aiPrompt: 'తెలుగు వ్యాకరణంలోని సవర్ణదీర్ఘ, గుణ సంధులు మరియు ద్విగు, ద్వంద్వ సమాసాలను తెలుగులో ఉదాహరణలతో వివరించండి.',
  },
  {
    id: 'edu-hin-ch1',
    classLevels: [10],
    subjectId: 'hindi',
    subjectName: 'Hindi (हिन्दी)',
    tutorSubject: 'Hindi',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / State Boards · हिन्दी',
    chapterNumber: 'व्याकरण 1',
    title: 'संधि, समास, वाच्य और औपचारिक लेखन',
    easyExplanation:
      'दो वर्णों के मेल से संधि तथा दो शब्दों के संक्षिप्त मेल से समास बनता है। वाक्य में क्रिया का मुख्य आधार वाच्य कहलाता है।',
    definitions: [
      { term: 'संधि', definition: 'दो निकटवर्ती वर्णों के मेल से होने वाला ध्वनि-परिवर्तन (स्वर, व्यंजन, विसर्ग)।' },
      { term: 'तत्पुरुष समास', definition: 'जिस समास में उत्तर पद प्रधान हो और कारक चिह्न का लोप हो (जैसे: राजपुत्र)।' },
    ],
    formulas: [
      'द्वंद्व समास: दोनों पद प्रधान (माता-पिता)',
      'कर्तृवाच्य (कर्ता) · कर्मवाच्य ("द्वारा") · भाववाच्य (असमर्थता/भाव)',
    ],
    importantQA: [
      {
        question: '"हिमालय" का संधि-विच्छेद और प्रकार लिखिए।',
        answer: 'हिम + आलय = हिमालय (दीर्घ स्वर संधि)।',
      },
    ],
    summary:
      'समास पहचानते समय पहले सही विग्रह लिखें और औपचारिक पत्र का प्रारूप साफ-सुथरा रखें।',
    everydayExample:
      'प्रधानाचार्य को अवकाश पत्र या नगर निगम को स्वच्छता पत्र लिखने में औपचारिक पत्र प्रारूप काम आता है।',
    aiPrompt: 'हिन्दी व्याकरण में संधि, समास और वाच्य के भेद सरल उदाहरणों सहित समझाइए।',
  },
  {
    id: 'edu-soc-ch1',
    classLevels: [10],
    subjectId: 'social-studies',
    subjectName: 'Social Studies',
    tutorSubject: 'Social Studies',
    boardFocus: 'all',
    boardBadge: 'Class 10 · CBSE / ICSE / AP & TS SSC / State',
    chapterNumber: 'Geography & Civics 1',
    title: 'India Relief, Rivers, Federalism & HDI Development',
    easyExplanation:
      'India’s physical landscape spans Himalayas, fertile plains, Peninsular plateau, and coasts. Politically, federalism shares power across Union and States while HDI measures well-being beyond income.',
    definitions: [
      { term: 'Federalism', definition: 'System where constitutional authority is divided between central and state governments (Union, State, Concurrent lists).' },
      { term: 'Human Development Index (HDI)', definition: 'Composite development measure combining per capita income, life expectancy (health), and education.' },
    ],
    formulas: [
      '73rd Amendment → Rural Panchayati Raj · 74th Amendment → Urban Municipalities',
      'Sectors: Primary (Agriculture) · Secondary (Industry) · Tertiary (Services)',
    ],
    importantQA: [
      {
        question: 'Why is HDI a better indicator than per capita income alone?',
        answer: 'Income alone hides health, literacy, and living quality; HDI combines income with education and life expectancy.',
      },
    ],
    summary:
      'Practice India outline map locations (Himalayan vs Peninsular rivers, plateaus) alongside constitutional lists.',
    everydayExample:
      'Public schools and hospitals turn state budgets into stronger long-term HDI outcomes.',
    aiPrompt: 'Compare Himalayan rivers and Peninsular rivers and explain HDI vs Per Capita Income for Class 10.',
  },
];

export function getBoardDisplayName(stateId: string, boardId: BoardTypeId): string {
  const st = INDIAN_STATES.find((s) => s.id === stateId) ?? INDIAN_STATES[0];
  if (boardId === 'cbse') return 'CBSE (NCERT Aligned)';
  if (boardId === 'icse') return 'CISCE / ICSE';
  return st.stateBoardShort;
}

export interface GlobalSearchResult {
  id: string;
  title: string;
  subtitle: string;
  category:
    | 'Chapter & Notes'
    | 'Subject'
    | 'State & Board'
    | 'Money Matters'
    | 'Life Skills'
    | 'Future Tech';
  targetPillar: 'education' | 'money' | 'life' | 'tech';
  educationTab?: 'subjects' | 'ai-tutor' | 'notes';
  stateId?: string;
  lessonId?: string;
}

export function searchPlatformContent(rawQuery: string): GlobalSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const results: GlobalSearchResult[] = [];

  for (const lesson of CURRICULUM_LESSONS) {
    const hay = `${lesson.title} ${lesson.subjectName} ${lesson.chapterNumber} ${lesson.easyExplanation} ${lesson.summary}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `sr-cur-${lesson.id}`,
        title: lesson.title,
        subtitle: `Class ${lesson.classLevels.join('/')} · ${lesson.subjectName} (${lesson.chapterNumber})`,
        category: 'Chapter & Notes',
        targetPillar: 'education',
        educationTab: 'notes',
        lessonId: lesson.id,
      });
    }
  }

  for (const st of INDIAN_STATES) {
    const hay = `${st.name} ${st.stateBoardShort} ${st.stateBoardFull} ${st.regionalLanguage}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `sr-state-${st.id}`,
        title: `${st.name} — ${st.stateBoardShort}`,
        subtitle: st.stateBoardFull,
        category: 'State & Board',
        targetPillar: 'education',
        educationTab: 'subjects',
        stateId: st.id,
      });
    }
  }

  for (const fin of FINANCE_LESSONS) {
    const hay = `${fin.title} ${fin.subtitle} ${fin.summary}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `sr-fin-${fin.id}`,
        title: fin.title,
        subtitle: `Money Matters · ${fin.subtitle}`,
        category: 'Money Matters',
        targetPillar: 'money',
      });
    }
  }

  for (const life of LIFE_SKILL_LESSONS) {
    const hay = `${life.title} ${life.focus} ${life.scenario}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `sr-life-${life.id}`,
        title: life.title,
        subtitle: `Life Skills · ${life.focus}`,
        category: 'Life Skills',
        targetPillar: 'life',
      });
    }
  }

  for (const tech of FUTURE_TECH_MODULES) {
    const hay = `${tech.title} ${tech.category} ${tech.summary}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `sr-tech-${tech.id}`,
        title: tech.title,
        subtitle: `Technology & Future Skills · ${tech.category}`,
        category: 'Future Tech',
        targetPillar: 'tech',
      });
    }
  }

  return results.slice(0, 12);
}
