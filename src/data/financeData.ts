export interface FinanceLesson {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  keyTakeaways: string[];
  studentExample: string;
}

export interface SimStockDefinition {
  symbol: string;
  name: string;
  sector: string;
  basePrice: number;
  description: string;
  volatility: number;
}

export interface MarketScenario {
  title: string;
  concept: string;
  explanation: string;
  sectorImpact: Record<string, number>; // multiplier delta e.g. +0.06
}

export const FINANCE_LESSONS: FinanceLesson[] = [
  {
    id: 'fin-stock-basics',
    title: 'Stock Market Basics',
    subtitle: 'How companies raise money and why stock prices move',
    summary:
      'A stock market is an organized marketplace where buyers and sellers trade tiny ownership pieces (shares) of public companies. Prices change based on company earnings, future growth expectations, and supply and demand.',
    keyTakeaways: [
      'Companies list on stock exchanges to raise capital for factories, research, and expansion without taking heavy loans.',
      'When more people want to buy a share than sell it, its price tends to rise; when more sell, it falls.',
      'Long-term market returns follow business growth over years, not daily price noise.',
    ],
    studentExample:
      'Think of a school canteen growing into 50 branches: if profits double steadily over 5 years, each ownership share becomes more valuable.',
  },
  {
    id: 'fin-shares',
    title: 'Shares and Shareholders',
    subtitle: 'Understanding fractional ownership and rights',
    summary:
      'A share represents one unit of ownership in a company. Anyone who holds shares is a shareholder—meaning they share in the company’s growth and sometimes receive dividends from its profits.',
    keyTakeaways: [
      'Owning 100 shares out of 1,00,000 total shares means owning 0.1% of the business.',
      'Shareholders can earn through price appreciation (capital gain) or profit payouts (dividends).',
      'Shareholders also carry risk: if the company performs poorly, share value can drop.',
    ],
    studentExample:
      'If 4 friends contribute ₹250 each to start a ₹1,000 book club and split into 10 shares, 1 share equals 10% ownership.',
  },
  {
    id: 'fin-nse-bse',
    title: 'NSE and BSE',
    subtitle: 'India’s two major national stock exchanges',
    summary:
      'In India, public shares are mainly traded on the Bombay Stock Exchange (BSE, established 1875) and the National Stock Exchange (NSE, started 1992), both regulated by SEBI to protect participants.',
    keyTakeaways: [
      'NIFTY 50 tracks 50 large, actively traded companies on the NSE.',
      'SENSEX tracks 30 well-established companies listed on the BSE.',
      'SEBI (Securities and Exchange Board of India) sets strict transparency and fairness rules.',
    ],
    studentExample:
      'Just as a cricket scoreboard summarizes a team’s total score, NIFTY 50 and SENSEX summarize overall market direction.',
  },
  {
    id: 'fin-ipo',
    title: 'IPO (Initial Public Offering)',
    subtitle: 'How a private company becomes publicly listed',
    summary:
      'An IPO is the first time a private company offers its shares to the public on a stock exchange like NSE or BSE to fund major expansion.',
    keyTakeaways: [
      'Before an IPO, a company is privately owned by founders and early investors.',
      'Companies publish a prospectus detailing revenues, risks, and how IPO funds will be used.',
      'Not every IPO rises on listing day—studying profits and valuation matters more than hype.',
    ],
    studentExample:
      'A growing solar startup sells 20% of its shares to the public for the first time to build a new manufacturing plant.',
  },
  {
    id: 'fin-mutual-funds',
    title: 'Mutual Funds',
    subtitle: 'Diversified baskets managed by professionals',
    summary:
      'A mutual fund pools money from many individuals to invest together across dozens of shares, bonds, or index companies—spreading risk instead of betting on a single company.',
    keyTakeaways: [
      'Diversification lowers the impact if one company performs poorly.',
      'Index funds simply mirror market indices like NIFTY 50 at very low cost.',
      'Each unit of a mutual fund has a Net Asset Value (NAV) updated daily.',
    ],
    studentExample:
      'Instead of carrying all eggs in one basket, a mutual fund places one egg in 50 different baskets.',
  },
  {
    id: 'fin-sip',
    title: 'SIP (Systematic Investment Plan)',
    subtitle: 'Building discipline through small, regular amounts',
    summary:
      'A SIP is a method of putting a fixed amount regularly (for example monthly) into a mutual fund, helping build consistency and reducing the stress of trying to guess market highs or lows.',
    keyTakeaways: [
      'Rupee-cost averaging: when prices dip, the same fixed amount buys more units; when prices rise, it buys fewer.',
      'Consistency over years matters far more than waiting for a "perfect" day.',
      'Starting habits early in adulthood maximizes the time compounding has to work.',
    ],
    studentExample:
      'Saving ₹1,000 every month automatically buys more units during dips and builds a habit without needing a large lump sum.',
  },
  {
    id: 'fin-budgeting',
    title: 'Savings and Budgeting',
    subtitle: 'Tracking income, needs, wants, and emergency buffers',
    summary:
      'Budgeting means giving every rupee a purpose before spending it. Even with pocket money or scholarship stipends, separating needs, wants, and savings builds lifelong financial control.',
    keyTakeaways: [
      'Simple 50-30-20 guideline: 50% Needs, 30% Wants, 20% Savings/Learning Goals.',
      'Always pay your savings goal first instead of saving only what is left over.',
      'An emergency buffer prevents small surprises from turning into debt.',
    ],
    studentExample:
      'Out of ₹1,000 monthly allowance, setting aside ₹200 first ensures your goal grows before impulse snacks use it up.',
  },
  {
    id: 'fin-compounding',
    title: 'Compound Interest',
    subtitle: 'Earning growth on your previous growth',
    summary:
      'In compound interest, returns earned in earlier years stay invested and generate additional returns in later years—creating an accelerating curve over time: A = P(1 + r/n)^(nt).',
    keyTakeaways: [
      'Time is the strongest multiplier in compounding—starting 5 years earlier often beats doubling amounts later.',
      'Compounding works for you in savings and against you in high-interest credit card debt.',
      'Use the interactive calculator below to see how rate and years reshape total value.',
    ],
    studentExample:
      '₹10,000 growing at 10% annually becomes ₹11,000 in Year 1, ₹12,100 in Year 2, and ₹25,937 in Year 10.',
  },
  {
    id: 'fin-assets-liabilities',
    title: 'Assets and Liabilities',
    subtitle: 'Knowing what puts money in vs takes money out',
    summary:
      'In practical financial literacy, an asset builds long-term value or income (like skills, education, or productive savings), while a liability creates ongoing payments or drains cash.',
    keyTakeaways: [
      'An expensive gadget bought on EMI loses value while costing monthly cash—a classic personal liability.',
      'Skills, books, health, and appreciating financial assets strengthen your future net worth.',
      'Net Worth = Total Assets − Total Liabilities.',
    ],
    studentExample:
      'Buying a ₹15,000 coding/study laptop that helps you build marketable skills acts like a productive asset; an impulse ₹15,000 luxury upgrade on debt is a liability.',
  },
  {
    id: 'fin-literacy',
    title: 'Everyday Financial Literacy',
    subtitle: 'Smart habits, inflation awareness, and scam protection',
    summary:
      'Financial literacy combines understanding inflation (rising prices reducing cash purchasing power), reading terms clearly, avoiding "get-rich-quick" traps, and protecting digital payment credentials.',
    keyTakeaways: [
      'If inflation is 6% per year, ₹100 kept idle buys less next year.',
      'Never share OTPs, UPI PINs, or click unknown "guaranteed return" links.',
      'Minors should focus on learning concepts and practicing with virtual simulators—never real speculative trading.',
    ],
    studentExample:
      'Any message promising "double your money in 7 days" is a scam warning sign—real wealth grows steadily through skills and patience.',
  },
  {
    id: 'fin-issue-shares',
    title: 'How Companies Issue Shares',
    subtitle: 'Primary market fundraising from founders to public investors',
    summary:
      'When a growing company needs funds to build new facilities or hire engineers without taking high-interest bank debt, it creates shares and offers a portion to investors—moving from private funding to public stock exchange listing.',
    keyTakeaways: [
      'Authorized and issued share capital divides ownership cleanly into standardized units.',
      'Companies first issue shares in the Primary Market (such as an IPO); afterward investors trade them on exchanges in the Secondary Market.',
      'Transparent audited financial reports are mandatory before public issuance.',
    ],
    studentExample:
      'Suppose a student robotics team splits ₹10,000 into 100 shares at ₹100 each so parents and mentors can fund a lab kit.',
  },
  {
    id: 'fin-risk-return',
    title: 'Risk and Return',
    subtitle: 'Why higher potential returns always carry higher uncertainty',
    summary:
      'In finance, risk is the possibility that an investment’s actual outcome differs from expectations—including temporary losses. Safer savings earn modest steady returns, while equities can grow more over long horizons with ups and downs along the way.',
    keyTakeaways: [
      'Bank savings accounts & fixed deposits prioritize safety and liquidity with moderate returns.',
      'Company shares fluctuate daily with earnings and market mood, requiring patience and diversification.',
      'Diversifying across multiple sectors (such as a broad Index fund) lowers single-company risk.',
    ],
    studentExample:
      'Carrying cash in a pocket earns 0% return, a bank savings account earns steady low interest, and a diversified equity index rises over 10+ years despite short-term dips.',
  },
];

export const SIM_STOCKS: SimStockDefinition[] = [
  {
    symbol: 'EDUTECH',
    name: 'SparkLearn Systems',
    sector: 'Technology',
    basePrice: 420,
    description: 'Educational software & cloud learning tools company.',
    volatility: 0.055,
  },
  {
    symbol: 'SOLARIN',
    name: 'GreenGrid Solar',
    sector: 'Clean Energy',
    basePrice: 285,
    description: 'Renewable solar grid & battery storage provider.',
    volatility: 0.06,
  },
  {
    symbol: 'BHARATF',
    name: 'Bharat Foods Ltd',
    sector: 'Consumer Goods',
    basePrice: 610,
    description: 'Steady household snacks, dairy, and staple goods.',
    volatility: 0.03,
  },
  {
    symbol: 'INDEX50',
    name: 'India 50 Index ETF',
    sector: 'Broad Index',
    basePrice: 240,
    description: 'Diversified basket tracking 50 large companies.',
    volatility: 0.025,
  },
  {
    symbol: 'MEDCARE',
    name: 'MedCare Diagnostics',
    sector: 'Healthcare',
    basePrice: 510,
    description: 'Diagnostic clinics and preventive health labs.',
    volatility: 0.04,
  },
];

export const MARKET_SCENARIOS: MarketScenario[] = [
  {
    title: 'Opening Learning Session',
    concept: 'Supply, Demand & Diversification',
    explanation:
      'Markets open steady. Notice how a broad Index ETF moves more calmly than single-sector stocks.',
    sectorImpact: {
      Technology: 0,
      'Clean Energy': 0,
      'Consumer Goods': 0,
      'Broad Index': 0,
      Healthcare: 0,
    },
  },
  {
    title: 'Quarterly Earnings Beat in Tech & Solar',
    concept: 'Corporate Earnings & Valuation',
    explanation:
      'Strong quarterly profits increase demand for SparkLearn Systems and GreenGrid Solar, lifting share prices.',
    sectorImpact: {
      Technology: 0.07,
      'Clean Energy': 0.06,
      'Consumer Goods': 0.015,
      'Broad Index': 0.03,
      Healthcare: 0.02,
    },
  },
  {
    title: 'Global Supply Chain Cost Spike',
    concept: 'Input Costs & Margin Pressure',
    explanation:
      'Higher component costs temporarily pressure tech and solar shares, while consumer essentials stay defensive.',
    sectorImpact: {
      Technology: -0.05,
      'Clean Energy': -0.045,
      'Consumer Goods': 0.02,
      'Broad Index': -0.015,
      Healthcare: 0.01,
    },
  },
  {
    title: 'Clean Energy Infrastructure Boost',
    concept: 'Policy Support & Long-Term Tailwinds',
    explanation:
      'New renewable grid investments lift clean energy and broad index shares.',
    sectorImpact: {
      Technology: 0.02,
      'Clean Energy': 0.085,
      'Consumer Goods': 0.01,
      'Broad Index': 0.025,
      Healthcare: 0.005,
    },
  },
  {
    title: 'Festival Consumer Demand Surge',
    concept: 'Seasonal Revenue Cycles',
    explanation:
      'Higher household spending boosts Bharat Foods and lifts overall index sentiment.',
    sectorImpact: {
      Technology: 0.015,
      'Clean Energy': 0.01,
      'Consumer Goods': 0.06,
      'Broad Index': 0.02,
      Healthcare: 0.015,
    },
  },
  {
    title: 'Short-Term Market Pullback',
    concept: 'Volatility & Rupee-Cost Averaging',
    explanation:
      'Temporary profit-taking pulls prices down. In SIPs, calm dips buy more units at lower virtual prices.',
    sectorImpact: {
      Technology: -0.04,
      'Clean Energy': -0.035,
      'Consumer Goods': -0.02,
      'Broad Index': -0.025,
      Healthcare: -0.015,
    },
  },
  {
    title: 'Preventive Healthcare Expansion',
    concept: 'Sector Rotation & Defensive Growth',
    explanation:
      'Rising demand for wellness labs lifts healthcare shares while technology consolidates.',
    sectorImpact: {
      Technology: 0.005,
      'Clean Energy': 0.015,
      'Consumer Goods': 0.01,
      'Broad Index': 0.02,
      Healthcare: 0.07,
    },
  },
];

export function getSimulatedStockPrices(marketTick: number): Record<string, number> {
  const prices: Record<string, number> = {};
  for (const stock of SIM_STOCKS) {
    let price = stock.basePrice;
    for (let t = 1; t <= marketTick; t++) {
      const scenario = MARKET_SCENARIOS[t % MARKET_SCENARIOS.length];
      const sectorMove = scenario.sectorImpact[stock.sector] ?? 0;
      // Deterministic micro-oscillation per stock + tick so every step feels organic yet predictable
      const micro = (((t * 17 + stock.symbol.charCodeAt(0) * 13) % 9) - 4) * 0.003;
      price = Math.max(40, price * (1 + sectorMove + micro));
    }
    prices[stock.symbol] = Number(price.toFixed(2));
  }
  return prices;
}
