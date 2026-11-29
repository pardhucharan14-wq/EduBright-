import type { TutorSubject } from '../components/EduSparkAIProSection';
import type { SubjectId } from './subjects';

export interface ChapterNoteItem {
  id: string;
  subjectId: SubjectId;
  tutorSubject: TutorSubject;
  chapterNumber: string;
  title: string;
  summary: string;
  keyPoints: string[];
  examTip: string;
  aiPrompt: string;
}

export interface ExamPrepChecklistItem {
  id: string;
  phase: string;
  title: string;
  detail: string;
}

export const CHAPTER_NOTES: ChapterNoteItem[] = [
  // Mathematics
  {
    id: 'edu-math-ch1',
    subjectId: 'mathematics',
    tutorSubject: 'Maths',
    chapterNumber: 'Chapter 1',
    title: 'Real Numbers & Fundamental Theorem of Arithmetic',
    summary:
      'Every composite number can be expressed uniquely as a product of primes, forming the basis for finding HCF, LCM, and proving irrationality.',
    keyPoints: [
      'HCF(a, b) × LCM(a, b) = a × b for any two positive integers a and b.',
      'A rational number p/q (in lowest terms) has a terminating decimal expansion if q is of the form 2^n × 5^m.',
      'Proof by contradiction is used to show √2, √3, and √5 are irrational.',
    ],
    examTip: 'Always express prime factors with exponents before picking lowest powers for HCF and highest powers for LCM.',
    aiPrompt: 'Explain Euclid’s division concept and how to prove √3 is irrational step by step for Class 10.',
  },
  {
    id: 'edu-math-ch4',
    subjectId: 'mathematics',
    tutorSubject: 'Maths',
    chapterNumber: 'Chapter 4',
    title: 'Quadratic Equations & Nature of Roots',
    summary:
      'Equations of the form ax² + bx + c = 0 (a ≠ 0) can be solved by factorization, completing the square, or the quadratic formula.',
    keyPoints: [
      'Quadratic Formula: x = (-b ± √(b² - 4ac)) / 2a.',
      'Discriminant D = b² - 4ac decides the nature of roots.',
      'D > 0 gives two distinct real roots; D = 0 gives equal real roots; D < 0 gives no real roots.',
    ],
    examTip: 'State the discriminant D explicitly first when questions ask for equal roots (set b² - 4ac = 0).',
    aiPrompt: 'Show how to solve word problems using quadratic equations with one clear Class 10 example.',
  },
  {
    id: 'edu-math-ch8',
    subjectId: 'mathematics',
    tutorSubject: 'Maths',
    chapterNumber: 'Chapter 8',
    title: 'Introduction to Trigonometry & Identities',
    summary:
      'Trigonometric ratios connect the angles and side lengths of right-angled triangles and simplify expressions through core identities.',
    keyPoints: [
      'sin θ = Opposite / Hypotenuse, cos θ = Adjacent / Hypotenuse, tan θ = sin θ / cos θ.',
      'Three fundamental identities: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ.',
      'Standard angle values (0°, 30°, 45°, 60°, 90°) solve heights and distances problems.',
    ],
    examTip: 'Convert sec, cosec, tan, and cot into sin and cos whenever you get stuck on a proof identity.',
    aiPrompt: 'Teach me an easy memory trick for the Class 10 trigonometric values table (0° to 90°).',
  },

  // Physical Science
  {
    id: 'edu-phy-ch1',
    subjectId: 'physical-science',
    tutorSubject: 'Physical Science',
    chapterNumber: 'Chapter 1',
    title: 'Refraction of Light & Lenses',
    summary:
      'Light bends when moving between media of different optical densities, enabling converging and diverging lenses to form real or virtual images.',
    keyPoints: [
      'Snell’s Law: n₁ sin i = n₂ sin r; refractive index n = c / v.',
      'Lens formula: 1/f = 1/v - 1/u (follow New Cartesian Sign Convention).',
      'Power of a lens P = 1 / f (in metres), measured in dioptres (D).',
    ],
    examTip: 'Always convert focal length to metres before computing lens power in dioptres.',
    aiPrompt: 'Explain convex vs concave lens image formation and sign convention simply for Class 10.',
  },
  {
    id: 'edu-phy-ch2',
    subjectId: 'physical-science',
    tutorSubject: 'Physical Science',
    chapterNumber: 'Chapter 2',
    title: 'Electricity & Ohm’s Law',
    summary:
      'Electric current is the flow of charge driven by potential difference, governed by resistance in series and parallel circuits.',
    keyPoints: [
      'Ohm’s Law: V = I × R at constant temperature.',
      'Series resistance: R_total = R₁ + R₂ + ... ; Parallel: 1/R_total = 1/R₁ + 1/R₂ + ...',
      'Electric power P = V × I = I²R = V²/R; electrical energy in kWh = (Watts × hours) / 1000.',
    ],
    examTip: 'Write given values with SI units first (V, A, Ω) before substituting into circuit formulas.',
    aiPrompt: 'Compare series and parallel circuits and solve a Class 10 numerical on equivalent resistance.',
  },
  {
    id: 'edu-phy-ch3',
    subjectId: 'physical-science',
    tutorSubject: 'Physical Science',
    chapterNumber: 'Chapter 3',
    title: 'Acids, Bases, Salts & pH Scale',
    summary:
      'Acids release H⁺ ions and bases release OH⁻ ions in water; their strength is measured on the 0–14 pH scale.',
    keyPoints: [
      'Neutral solution pH = 7; acidic < 7; basic > 7.',
      'Acid + Base → Salt + Water (Neutralization reaction).',
      'Key compounds: Baking soda (NaHCO₃), Washing soda (Na₂CO₃·10H₂O), Plaster of Paris (CaSO₄·½H₂O).',
    ],
    examTip: 'Memorize the chemical formula and preparation reaction for Bleaching Powder and Plaster of Paris.',
    aiPrompt: 'Explain the pH scale and uses of baking soda, washing soda, and Plaster of Paris for Class 10.',
  },

  // Biological Science
  {
    id: 'edu-bio-ch1',
    subjectId: 'biological-science',
    tutorSubject: 'Biological Science',
    chapterNumber: 'Chapter 1',
    title: 'Life Processes: Nutrition & Respiration',
    summary:
      'Living organisms obtain energy through autotrophic or heterotrophic nutrition and release ATP via aerobic or anaerobic respiration.',
    keyPoints: [
      'Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in the presence of sunlight and chlorophyll.',
      'Aerobic respiration yields ~36–38 ATP in mitochondria; anaerobic yields 2 ATP.',
      'Human digestive enzymes: Salivary amylase (starch), Pepsin (proteins), Lipase (fats).',
    ],
    examTip: 'Draw a neat labeled diagram of stomata or the human alimentary canal for full descriptive marks.',
    aiPrompt: 'Compare aerobic and anaerobic respiration and explain photosynthesis light/dark reactions simply.',
  },
  {
    id: 'edu-bio-ch2',
    subjectId: 'biological-science',
    tutorSubject: 'Biological Science',
    chapterNumber: 'Chapter 2',
    title: 'Transportation, Excretion & Coordination',
    summary:
      'The heart and vascular tissues transport nutrients and gases, nephrons filter nitrogenous waste, and nerves/hormones coordinate responses.',
    keyPoints: [
      'Double circulation in humans keeps oxygenated and deoxygenated blood separate.',
      'Xylem transports water upward; Phloem translocates food bidirectionally.',
      'Nephrons are the structural and functional filtration units of the kidney.',
    ],
    examTip: 'Distinguish clearly between xylem/phloem and arteries/veins in tabular points.',
    aiPrompt: 'Explain human double circulation and how a nephron filters blood step by step.',
  },
  {
    id: 'edu-bio-ch3',
    subjectId: 'biological-science',
    tutorSubject: 'Biological Science',
    chapterNumber: 'Chapter 3',
    title: 'Heredity, Genetics & Environment',
    summary:
      'Traits pass from parents to offspring through genes and chromosomes according to Mendel’s laws of inheritance.',
    keyPoints: [
      'Monohybrid F2 phenotypic ratio = 3 : 1; genotypic ratio = 1 : 2 : 1.',
      'Human sex determination depends on X or Y chromosome inherited from the father.',
      'Only ~10% of energy passes to the next trophic level in a food chain.',
    ],
    examTip: 'Always show a Punnett square when explaining Mendel’s cross or human sex determination.',
    aiPrompt: 'Explain Mendel’s monohybrid and dihybrid crosses with a Punnett square for Class 10.',
  },

  // English
  {
    id: 'edu-eng-ch1',
    subjectId: 'english',
    tutorSubject: 'English',
    chapterNumber: 'Unit 1',
    title: 'Active Voice, Passive Voice & Reported Speech',
    summary:
      'Mastering voice conversion and direct-to-indirect speech transformations ensures accuracy in Class 10 editing and grammar sections.',
    keyPoints: [
      'Passive structure: Object + appropriate "be" verb + Past Participle (V3) + by + Subject.',
      'In reported speech, simple present shifts to simple past when the reporting verb is in past tense.',
      'Time expressions shift: "today" → "that day", "tomorrow" → "the next day", "now" → "then".',
    ],
    examTip: 'Check subject-verb agreement (singular vs plural object) carefully after moving the object to the front.',
    aiPrompt: 'Give me 5 solved examples converting active to passive voice and direct to indirect speech.',
  },
  {
    id: 'edu-eng-ch2',
    subjectId: 'english',
    tutorSubject: 'English',
    chapterNumber: 'Unit 2',
    title: 'Clauses, Conditionals & Essay Framing',
    summary:
      'Combining sentences using relative, adverbial, and conditional clauses makes answers grammatically crisp and expressive.',
    keyPoints: [
      'First Conditional (likely): If + Present Simple, will + Base Verb.',
      'Third Conditional (unreal past): If + Past Perfect, would have + V3.',
      'Formal letters & essays require clear intro, 2 focused body paragraphs, and concise conclusion.',
    ],
    examTip: 'Never mix "would" inside the "if" clause in standard conditional sentences.',
    aiPrompt: 'Explain all three English conditional sentences with easy Class 10 examples.',
  },

  // Telugu
  {
    id: 'edu-tel-ch1',
    subjectId: 'telugu',
    tutorSubject: 'Telugu',
    chapterNumber: 'భాగం 1',
    title: 'సంధులు & సమాసాలు (Sandhulu & Samasalu)',
    summary:
      'తెలుగు వ్యాకరణంలో సవర్ణదీర్ఘ, గుణ, యణాదేశ, త్రిక సంధులు మరియు తత్పురుష, ద్వంద్వ, ద్విగు సమాసాలు పరీక్షల్లో అత్యంత ముఖ్యమైనవి.',
    keyPoints: [
      'సవర్ణదీర్ఘ సంధి: అ, ఇ, ఉ, ఋ లకు సవర్ణమైన అచ్చులు పరమైతే దీర్ఘం ఏకాదేశమవుతుంది (ఉదా: రామ + ఆలయం = రామాలయం).',
      'గుణ సంధి: అకారానికి ఇ, ఉ, ఋ పరమైతే క్రమంగా ఏ, ఓ, అర్ లు వస్తాయి.',
      'ద్విగు సమాసం: సంఖ్యావాచకం పూర్వపదంగా ఉంటే ద్విగు సమాసం (ఉదా: మూడు లోకాలు = త్రిలోకాలు).',
    ],
    examTip: 'పదాన్ని విడదీసి చూసిన తర్వాత పూర్వపద చివరి అచ్చు, పరపద మొదటి అచ్చును గుర్తించి సంధి పేరు రాయండి.',
    aiPrompt: 'తెలుగు వ్యాకరణంలోని ముఖ్యమైన సంధులు మరియు సమాసాలను సులభమైన ఉదాహరణలతో తెలుగులో వివరించండి.',
  },
  {
    id: 'edu-tel-ch2',
    subjectId: 'telugu',
    tutorSubject: 'Telugu',
    chapterNumber: 'భాగం 2',
    title: 'అలంకారాలు & ఛందస్సు (Alankaralu & Chandassu)',
    summary:
      'ఉపమ, రూపక, ఉత్ప్రేక్ష, అతిశయోక్తి అలంకారాలు మరియు ఉత్పలమాల, చంపకమాల, శార్దూలం, మత్తేభం పద్య లక్షణాలు.',
    keyPoints: [
      'ఉపమాలంకారం: ఉపమాన ఉపమేయాలకు మనోహరమైన పోలిక చెప్పడం (వలె, లాగా వంటి ఉపమావాచకాలు).',
      'ఉత్పలమాల గణాలు: భ, ర, న, భ, భ, ర, వ (20 అక్షరాలు, యతి 10వ అక్షరం).',
      'చంపకమాల గణాలు: న, జ, భ, జ, జ, జ, ర (21 అక్షరాలు, యతి 11వ అక్షరం).',
    ],
    examTip: 'లఘువు (I), గురువు (U) గుర్తులను తప్పు లేకుండా వేసి మూడు-మూడు అక్షరాల గణాలుగా విభజించండి.',
    aiPrompt: 'ఉత్పలమాల మరియు చంపకమాల పద్య లక్షణాలను ఉదాహరణతో తెలుగులో వివరించండి.',
  },

  // Hindi
  {
    id: 'edu-hin-ch1',
    subjectId: 'hindi',
    tutorSubject: 'Hindi',
    chapterNumber: 'अध्याय 1',
    title: 'संधि, समास और उपसर्ग-प्रत्यय',
    summary:
      'दो वर्णों के मेल से संधि तथा दो शब्दों के संक्षिप्त मेल से समास बनता है; उपसर्ग शब्द के आरंभ में और प्रत्यय अंत में जुड़ते हैं।',
    keyPoints: [
      'संधि के तीन मुख्य भेद: स्वर संधि, व्यंजन संधि और विसर्ग संधि।',
      'तत्पुरुष समास में उत्तर पद प्रधान होता है तथा कारक चिह्नों का लोप होता है।',
      'द्वंद्व समास में दोनों पद प्रधान होते हैं (जैसे: माता-पिता)।',
    ],
    examTip: 'समास पहचानते समय पहले उसका सही विग्रह करें, इससे तत्पुरुष और कर्मधारय में भ्रम नहीं होगा।',
    aiPrompt: 'हिन्दी व्याकरण में संधि और समास के भेद सरल उदाहरणों सहित समझाइए।',
  },
  {
    id: 'edu-hin-ch2',
    subjectId: 'hindi',
    tutorSubject: 'Hindi',
    chapterNumber: 'अध्याय 2',
    title: 'वाच्य, मुहावरे और पत्र लेखन',
    summary:
      'कर्तृवाच्य, कर्मवाच्य और भाववाच्य की पहचान तथा औपचारिक पत्र और अनुच्छेद लेखन की प्रभावी शैली।',
    keyPoints: [
      'कर्तृवाच्य में क्रिया कर्ता के लिंग व वचन के अनुसार होती है।',
      'कर्मवाच्य में "द्वारा" या "से" का प्रयोग होता है और क्रिया कर्म के अनुसार होती है।',
      'औपचारिक पत्र में विषय स्पष्ट, संक्षिप्त और विनम्र होना चाहिए।',
    ],
    examTip: 'पत्र लेखन में प्रेषक, दिनांक, विषय और समापन का प्रारूप साफ-सुथरा रखें।',
    aiPrompt: 'हिन्दी में कर्तृवाच्य, कर्मवाच्य और भाववाच्य को उदाहरण सहित समझाएं।',
  },

  // Social Studies
  {
    id: 'edu-soc-ch1',
    subjectId: 'social-studies',
    tutorSubject: 'Social Studies',
    chapterNumber: 'Unit 1',
    title: 'Indian Geography: Relief, Rivers & Monsoon',
    summary:
      'India’s physical divisions—Himalayas, Indo-Gangetic Plains, Peninsular Plateau, Coastal Plains, and Islands—shape climate, soil, and agriculture.',
    keyPoints: [
      'Perennial Himalayan rivers (Indus, Ganga, Brahmaputra) vs seasonal Peninsular rivers (Godavari, Krishna, Kaveri).',
      'Southwest monsoon (June–September) brings the majority of India’s annual rainfall.',
      'Western Ghats and Eastern Ghats border the Deccan Plateau.',
    ],
    examTip: 'Practice locating major rivers, mountain ranges, and soil zones on an outline map of India.',
    aiPrompt: 'Compare Himalayan rivers and Peninsular rivers in 5 clear points for Class 10 Social Studies.',
  },
  {
    id: 'edu-soc-ch2',
    subjectId: 'social-studies',
    tutorSubject: 'Social Studies',
    chapterNumber: 'Unit 2',
    title: 'Indian Constitution, Federalism & Economics',
    summary:
      'India’s parliamentary democracy divides powers across Union, State, and Concurrent lists while development tracks GDP, literacy, and sustainability.',
    keyPoints: [
      '73rd and 74th Constitutional Amendments strengthened rural Panchayati Raj and urban municipalities.',
      'Three economic sectors: Primary (agriculture), Secondary (manufacturing), Tertiary (services).',
      'Human Development Index (HDI) combines per capita income, health (life expectancy), and education.',
    ],
    examTip: 'Remember why HDI is a broader indicator of development than per capita income alone.',
    aiPrompt: 'Explain India’s three economic sectors and why HDI is better than income alone for Class 10.',
  },
];

export const EXAM_PREP_TIPS: ExamPrepChecklistItem[] = [
  {
    id: 'prep-1',
    phase: '30 Days Before Boards',
    title: 'Finish Core Chapter Notes Across All 7 Subjects',
    detail: 'Use short active-recall summaries instead of passive re-reading; write down key formulas and Telugu/Hindi sandhi rules on 1 revision sheet per subject.',
  },
  {
    id: 'prep-2',
    phase: '14 Days Before Boards',
    title: 'Solve Previous Board Papers & Ask AI Doubt Solver',
    detail: 'Practice writing complete step-by-step answers on paper, then upload photos of tricky problems to EduSpark AI for clear step-by-step explanations.',
  },
  {
    id: 'prep-3',
    phase: '7 Days Before Boards',
    title: 'Diagrams, Map Work & Presentation Accuracy',
    detail: 'Rehearse clean pencil-labeled biology diagrams, ray diagrams in Physics, SI units in numericals, and Indian geography map locations.',
  },
  {
    id: 'prep-4',
    phase: 'Exam Day Strategy',
    title: 'Read the Question Paper in 15 Minutes & Pace Yourself',
    detail: 'Attempt confident sections first, show every math step clearly, underline final answers, and reserve the last 10 minutes to verify units and question numbers.',
  },
];
