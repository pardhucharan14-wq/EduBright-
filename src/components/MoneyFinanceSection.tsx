import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Coins,
  Play,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  FINANCE_LESSONS,
  MARKET_SCENARIOS,
  SIM_STOCKS,
  getSimulatedStockPrices,
} from '../data/financeData';
import { usePlatformProgress } from '../context/PlatformProgressContext';

type FinanceTab = 'lessons' | 'calculator' | 'simulator';

function formatINR(value: number): string {
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function MoneyFinanceSection() {
  const [activeTab, setActiveTab] = useState<FinanceTab>('lessons');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(FINANCE_LESSONS[0].id);

  // Compound Interest & SIP Calculator state
  const [monthlySave, setMonthlySave] = useState<number>(1500);
  const [annualRate, setAnnualRate] = useState<number>(10);
  const [years, setYears] = useState<number>(10);

  // Virtual Stock Market Simulator state
  const [selectedSymbol, setSelectedSymbol] = useState<string>(SIM_STOCKS[0].symbol);
  const [shareQty, setShareQty] = useState<number>(5);
  const [tradeFeedback, setTradeFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const {
    data,
    completeLesson,
    executeVirtualTrade,
    advanceMarketTick,
    resetVirtualPortfolio,
  } = usePlatformProgress();

  const selectedLesson =
    FINANCE_LESSONS.find((l) => l.id === selectedLessonId) ?? FINANCE_LESSONS[0];
  const completedFinanceCount = FINANCE_LESSONS.filter((l) =>
    data.completedLessons.includes(l.id)
  ).length;

  // Compounding calculation
  const compoundingSummary = useMemo(() => {
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;
    const totalSaved = monthlySave * months;
    let futureValue = totalSaved;
    if (monthlyRate > 0) {
      futureValue =
        monthlySave *
        (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    }
    const growthEarned = Math.max(0, futureValue - totalSaved);
    const principalPct = futureValue > 0 ? (totalSaved / futureValue) * 100 : 100;
    return {
      totalSaved: Math.round(totalSaved),
      futureValue: Math.round(futureValue),
      growthEarned: Math.round(growthEarned),
      principalPct,
    };
  }, [monthlySave, annualRate, years]);

  // Virtual Stock Simulator prices & P&L
  const currentTick = data.portfolio.marketTick;
  const currentPrices = useMemo(
    () => getSimulatedStockPrices(currentTick),
    [currentTick]
  );
  const previousPrices = useMemo(
    () => getSimulatedStockPrices(Math.max(0, currentTick - 1)),
    [currentTick]
  );

  const activeScenario =
    MARKET_SCENARIOS[currentTick % MARKET_SCENARIOS.length];

  const activeStock =
    SIM_STOCKS.find((s) => s.symbol === selectedSymbol) ?? SIM_STOCKS[0];
  const activeStockPrice = currentPrices[activeStock.symbol];
  const holdingForSelected = data.portfolio.holdings[activeStock.symbol];

  const holdingsList = Object.values(data.portfolio.holdings);
  const holdingsMarketValue = holdingsList.reduce(
    (sum, h) => sum + h.shares * (currentPrices[h.symbol] ?? h.avgPrice),
    0
  );
  const holdingsCostBasis = holdingsList.reduce(
    (sum, h) => sum + h.shares * h.avgPrice,
    0
  );
  const unrealizedPnl = holdingsMarketValue - holdingsCostBasis;
  const totalVirtualValue = data.portfolio.virtualCash + holdingsMarketValue;
  const totalImaginaryReturn = totalVirtualValue - 100000;

  const handleOrder = (type: 'BUY' | 'SELL') => {
    const result = executeVirtualTrade(
      type,
      activeStock.symbol,
      activeStock.name,
      shareQty,
      activeStockPrice
    );
    if (result.ok) {
      setTradeFeedback({
        ok: true,
        text: `${type === 'BUY' ? 'Bought' : 'Sold'} ${shareQty} virtual shares of ${activeStock.symbol} at ${formatINR(activeStockPrice)}.`,
      });
    } else {
      setTradeFeedback({
        ok: false,
        text: result.error || 'Could not place virtual order.',
      });
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-[#070d1d] transition-colors">
      {/* Header + Educational Safety Notice */}
      <section className="pt-10 pb-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e1730] dark:to-[#070d1d] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
                Financial Literacy &amp; Virtual Practice
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Money Matters – Financial Learning
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Understand stocks, how companies issue shares, NSE &amp; BSE, IPOs, mutual
                funds, SIPs, budgeting, compound interest, assets vs. liabilities, and
                risk vs. return—then practice safely in our Virtual Stock Market Simulator.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-mono tabular-nums text-slate-600 dark:text-slate-300">
              <span className="text-teal-700 dark:text-[#65e6c4] font-semibold">
                {completedFinanceCount} / {FINANCE_LESSONS.length} Lessons Completed
              </span>
            </div>
          </div>

          {/* Mandatory Educational Safety Disclaimer */}
          <div className="mb-6 p-4 rounded-xl bg-amber-50 dark:bg-[#0e1730] border border-amber-300 dark:border-amber-400/30 flex items-start gap-3 text-xs sm:text-sm text-amber-950 dark:text-slate-200">
            <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-amber-950 dark:text-white">
                Educational Purpose Only:{' '}
              </span>
              All lessons and simulator exercises teach financial concepts only—never
              real investment advice. EduSpark never connects to real trading accounts
              and never encourages minors to open trading accounts or invest real money.
            </div>
          </div>

          {/* Division Tabs */}
          <div
            role="tablist"
            aria-label="Money Matters sections"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {[
              { id: 'lessons' as const, label: `${FINANCE_LESSONS.length} Financial Lessons`, icon: BookOpen },
              { id: 'simulator' as const, label: 'Virtual Stock Market Simulator', icon: TrendingUp },
              { id: 'calculator' as const, label: 'Compound Interest & SIP Lab', icon: Calculator },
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

      {/* TAB 1: Interactive Financial Lessons */}
      {activeTab === 'lessons' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Topic Selector List */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {FINANCE_LESSONS.map((lesson, idx) => {
                const isSelected = lesson.id === selectedLesson.id;
                const isDone = data.completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-teal-50 dark:bg-[#132043] border-teal-600 dark:border-[#65e6c4] text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-[#0e1730] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-teal-600/40 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4] mb-0.5">
                        {String(idx + 1).padStart(2, '0')} · {lesson.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {lesson.subtitle}
                      </div>
                    </div>
                    {isDone && (
                      <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Lesson Reading Deck */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 sm:p-8 space-y-6">
              <div>
                <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                  {selectedLesson.subtitle}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {selectedLesson.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {selectedLesson.summary}
              </p>

              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Key Takeaways
                </h3>
                <ul className="space-y-2">
                  {selectedLesson.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-teal-700 dark:text-[#65e6c4] font-mono font-bold mt-0.5">
                        {idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-teal-700 dark:text-[#65e6c4]">
                  Student Example:{' '}
                </span>
                {selectedLesson.studentExample}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={data.completedLessons.includes(selectedLesson.id)}
                  onClick={() => completeLesson(selectedLesson.id, 15)}
                  className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    data.completedLessons.includes(selectedLesson.id)
                      ? 'bg-slate-100 dark:bg-white/5 text-teal-700 dark:text-[#65e6c4] border border-teal-600/30 dark:border-[#65e6c4]/30 cursor-default'
                      : 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {data.completedLessons.includes(selectedLesson.id)
                    ? 'Lesson Completed'
                    : 'Mark Lesson Learned (+15 XP)'}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('simulator')}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Practice in Stock Simulator
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Virtual Stock Market Simulator */}
      {activeTab === 'simulator' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
            {/* Simulator Metrics Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Virtual Cash Available
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                  {formatINR(data.portfolio.virtualCash)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Simulated EduCoins only
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Virtual Holdings Value
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                  {formatINR(holdingsMarketValue)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {holdingsList.length} active positions
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Total Virtual Portfolio
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold text-teal-700 dark:text-[#65e6c4]">
                  {formatINR(totalVirtualValue)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Started at ₹1,00,000.00
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Imaginary Profit / Loss
                </div>
                <div
                  className={`font-mono tabular-nums text-2xl font-bold flex items-center gap-1.5 ${
                    totalImaginaryReturn >= 0
                      ? 'text-teal-700 dark:text-[#65e6c4]'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {totalImaginaryReturn >= 0 ? (
                    <ArrowUpRight className="w-5 h-5" />
                  ) : (
                    <ArrowDownRight className="w-5 h-5" />
                  )}
                  <span>
                    {totalImaginaryReturn >= 0 ? '+' : ''}
                    {formatINR(totalImaginaryReturn)}
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono tabular-nums">
                  Unrealized: {unrealizedPnl >= 0 ? '+' : ''}
                  {formatINR(unrealizedPnl)}
                </div>
              </div>
            </div>

            {/* Market Event Banner & Advance Market Button */}
            <div className="rounded-2xl bg-teal-50 dark:bg-[#132043] border border-teal-200 dark:border-white/15 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4]">
                  Simulated Day #{currentTick + 1} · Market Concept: {activeScenario.concept}
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {activeScenario.title}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl">
                  {activeScenario.explanation}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    advanceMarketTick();
                    setTradeFeedback(null);
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Next Simulated Day
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetVirtualPortfolio();
                    setTradeFeedback({
                      ok: true,
                      text: 'Virtual portfolio reset to ₹1,00,000.00.',
                    });
                  }}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white dark:bg-transparent border border-slate-300 dark:border-white/20 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo
                </button>
              </div>
            </div>

            {/* Simulator Split Grid: Market Watchlist + Order Ticket */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Simulated Watchlist */}
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Simulated Market Watchlist
                  </h3>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Virtual Prices Only
                  </span>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-white/10">
                  {SIM_STOCKS.map((stock) => {
                    const price = currentPrices[stock.symbol];
                    const prev = previousPrices[stock.symbol];
                    const deltaPct =
                      currentTick === 0
                        ? 0
                        : Number((((price - prev) / prev) * 100).toFixed(2));
                    const isPicked = stock.symbol === activeStock.symbol;
                    const held = data.portfolio.holdings[stock.symbol]?.shares ?? 0;

                    return (
                      <button
                        key={stock.symbol}
                        type="button"
                        onClick={() => {
                          setSelectedSymbol(stock.symbol);
                          setTradeFeedback(null);
                        }}
                        className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isPicked
                            ? 'bg-teal-50 dark:bg-[#132043]'
                            : 'hover:bg-slate-50 dark:hover:bg-white/5'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                              {stock.symbol}
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              · {stock.sector}
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate">
                            {stock.name}
                            {held > 0 && (
                              <span className="text-teal-700 dark:text-[#65e6c4] font-mono ml-2 font-semibold">
                                ({held} held)
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-right shrink-0 font-mono tabular-nums">
                          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {formatINR(price)}
                          </div>
                          <div
                            className={`text-xs font-semibold ${
                              deltaPct > 0
                                ? 'text-teal-700 dark:text-[#65e6c4]'
                                : deltaPct < 0
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Buy / Sell Order Desk */}
              <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 space-y-5">
                <div>
                  <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                    Virtual Practice Order · {activeStock.sector}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {activeStock.name} ({activeStock.symbol})
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {activeStock.description}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 flex items-center justify-between font-mono tabular-nums">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Simulated Price
                    </div>
                    <div className="text-xl font-bold text-slate-900 dark:text-white">
                      {formatINR(activeStockPrice)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Currently Held
                    </div>
                    <div className="text-xl font-bold text-teal-700 dark:text-[#65e6c4]">
                      {holdingForSelected?.shares ?? 0} shares
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="simShareQty"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Quantity (Virtual Shares)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="simShareQty"
                      type="number"
                      min={1}
                      max={500}
                      value={shareQty}
                      onChange={(e) =>
                        setShareQty(Math.max(1, Math.min(500, Number(e.target.value) || 1)))
                      }
                      className="w-28 min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white font-mono text-base focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none"
                    />
                    <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      Order Value: {formatINR(shareQty * activeStockPrice)}
                    </div>
                  </div>
                </div>

                {tradeFeedback && (
                  <div
                    role="status"
                    className={`p-3 rounded-xl border text-xs sm:text-sm ${
                      tradeFeedback.ok
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-[#65e6c4]/40 text-emerald-800 dark:text-[#65e6c4]'
                        : 'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-400/40 text-red-700 dark:text-red-200'
                    }`}
                  >
                    {tradeFeedback.text}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleOrder('BUY')}
                    className="min-h-[46px] px-4 py-2.5 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-sm font-bold transition-colors cursor-pointer"
                  >
                    Buy Virtual
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOrder('SELL')}
                    className="min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/15 text-sm font-bold transition-colors cursor-pointer"
                  >
                    Sell Virtual
                  </button>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    Practice mode uses imaginary cash only—no real bank, demat, or
                    brokerage account is connected.
                  </span>
                </p>
              </div>
            </div>

            {/* Holdings & Recent Virtual Trades */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Your Simulated Holdings
                </h3>
                {holdingsList.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No virtual shares held yet. Pick any company above and click Buy
                    Virtual to see how diversification and average buy price work.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {holdingsList.map((h) => {
                      const ltp = currentPrices[h.symbol] ?? h.avgPrice;
                      const pnl = (ltp - h.avgPrice) * h.shares;
                      return (
                        <div
                          key={h.symbol}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                              {h.symbol} · {h.shares} shares
                            </div>
                            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              Avg {formatINR(h.avgPrice)} · Now {formatINR(ltp)}
                            </div>
                          </div>
                          <div
                            className={`text-right font-mono tabular-nums text-sm font-bold ${
                              pnl >= 0
                                ? 'text-teal-700 dark:text-[#65e6c4]'
                                : 'text-red-600 dark:text-red-400'
                            }`}
                          >
                            {pnl >= 0 ? '+' : ''}
                            {formatINR(pnl)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Simulated Trade History
                </h3>
                {data.portfolio.trades.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No simulated orders placed yet.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {data.portfolio.trades.map((tr) => (
                      <div
                        key={tr.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div>
                          <span
                            className={`font-mono font-bold mr-2 ${
                              tr.type === 'BUY'
                                ? 'text-teal-700 dark:text-[#65e6c4]'
                                : 'text-amber-600 dark:text-amber-300'
                            }`}
                          >
                            {tr.type}
                          </span>
                          <span className="text-slate-900 dark:text-white font-semibold">
                            {tr.shares} × {tr.symbol}
                          </span>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                            Day #{tr.tick + 1} · {tr.timestamp}
                          </div>
                        </div>
                        <div className="text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">
                          {formatINR(tr.total)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: Interactive Compound Interest & SIP Lab */}
      {activeTab === 'calculator' && (
        <section className="py-12 sm:py-16">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <div className="text-xs font-mono font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                    Interactive Math + Money Visualizer
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    Compound Interest &amp; SIP Lab
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    Adjust monthly virtual savings, assumed annual growth rate, and time
                    horizon to see how patience and compounding work together.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-700 dark:text-slate-300">
                      Monthly Habit Saving
                    </span>
                    <span className="text-teal-700 dark:text-[#65e6c4] font-bold">
                      ₹{monthlySave.toLocaleString('en-IN')} / month
                    </span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={10000}
                    step={500}
                    value={monthlySave}
                    onChange={(e) => setMonthlySave(Number(e.target.value))}
                    className="w-full accent-teal-600 dark:accent-[#65e6c4] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-700 dark:text-slate-300">
                      Illustrative Annual Rate
                    </span>
                    <span className="text-teal-700 dark:text-[#65e6c4] font-bold">
                      {annualRate}% p.a.
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={15}
                    step={1}
                    value={annualRate}
                    onChange={(e) => setAnnualRate(Number(e.target.value))}
                    className="w-full accent-teal-600 dark:accent-[#65e6c4] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-700 dark:text-slate-300">Time Horizon</span>
                    <span className="text-teal-700 dark:text-[#65e6c4] font-bold">
                      {years} Years
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={30}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-teal-600 dark:accent-[#65e6c4] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 p-6 space-y-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-[#65e6c4]">
                  <Coins className="w-4 h-4" />
                  <span>Projected Educational Breakdown</span>
                </div>

                <div className="font-mono tabular-nums space-y-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Total Projected Value
                    </div>
                    <div className="text-3xl font-bold text-teal-700 dark:text-[#65e6c4]">
                      ₹{compoundingSummary.futureValue.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-white/10">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Amount Put In
                      </div>
                      <div className="text-lg font-bold text-slate-900 dark:text-white">
                        ₹{compoundingSummary.totalSaved.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Compounded Growth
                      </div>
                      <div className="text-lg font-bold text-sky-600 dark:text-sky-300">
                        +₹{compoundingSummary.growthEarned.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Ratio Bar */}
                <div className="space-y-2">
                  <div className="h-3 w-full rounded-full bg-sky-500/80 dark:bg-sky-400/80 overflow-hidden flex">
                    <div
                      className="h-full bg-teal-600 dark:bg-[#65e6c4] transition-all duration-300"
                      style={{ width: `${compoundingSummary.principalPct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <span>Saved Principal ({Math.round(compoundingSummary.principalPct)}%)</span>
                    <span>
                      Compound Growth ({Math.round(100 - compoundingSummary.principalPct)}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
