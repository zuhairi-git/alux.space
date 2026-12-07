// Sample data for the Meridian prototype. The tickers are real symbols used as
// placeholders; every figure, alert, person and quotation is invented.

export type TabKey = 'dashboard' | 'markets' | 'copilot' | 'alerts' | 'profile';
export const TAB_KEYS: readonly TabKey[] = ['dashboard', 'markets', 'copilot', 'alerts', 'profile'];

// ── Quotes ───────────────────────────────────────────────────────────────────

export type Sector = 'Technology' | 'Healthcare' | 'Financials' | 'Consumer' | 'Energy' | 'Industrials';

export interface Quote {
  ticker: string;
  name: string;
  sector: Sector;
  price: number;
  /** Today's move, in percent. */
  changePct: number;
  marketCap: string;
  pe: string;
  high52: number;
  low52: number;
  /** Share of analysts rating it a buy, in percent. */
  bullish: number;
  /** Fixes the shape of the generated price history. */
  seed: number;
}

export const quotes: Quote[] = [
  { ticker: 'NVDA', name: 'NVIDIA Corp', sector: 'Technology', price: 878.37, changePct: 5.1, marketCap: '$2.15T', pe: '64.2×', high52: 974.0, low52: 373.54, bullish: 72, seed: 11 },
  { ticker: 'AAPL', name: 'Apple Inc', sector: 'Technology', price: 198.11, changePct: 2.4, marketCap: '$3.04T', pe: '30.8×', high52: 199.62, low52: 164.08, bullish: 61, seed: 23 },
  { ticker: 'MSFT', name: 'Microsoft Corp', sector: 'Technology', price: 415.6, changePct: 1.8, marketCap: '$3.09T', pe: '36.1×', high52: 430.82, low52: 309.45, bullish: 78, seed: 37 },
  { ticker: 'TSLA', name: 'Tesla Inc', sector: 'Consumer', price: 175.22, changePct: -3.2, marketCap: '$558B', pe: '43.8×', high52: 299.29, low52: 138.8, bullish: 44, seed: 41 },
  { ticker: 'SMCI', name: 'Super Micro Computer', sector: 'Technology', price: 1012.45, changePct: 18.2, marketCap: '$58B', pe: '18.3×', high52: 1229.15, low52: 406.32, bullish: 66, seed: 53 },
  { ticker: 'META', name: 'Meta Platforms', sector: 'Technology', price: 502.3, changePct: 3.4, marketCap: '$1.25T', pe: '24.1×', high52: 531.49, low52: 274.38, bullish: 70, seed: 67 },
  { ticker: 'AMZN', name: 'Amazon.com', sector: 'Consumer', price: 178.25, changePct: 1.9, marketCap: '$1.87T', pe: '36.7×', high52: 201.2, low52: 118.35, bullish: 74, seed: 71 },
  { ticker: 'ARM', name: 'Arm Holdings', sector: 'Technology', price: 132.8, changePct: 12.4, marketCap: '$138B', pe: '92.5×', high52: 164.0, low52: 46.5, bullish: 58, seed: 83 },
  { ticker: 'PLTR', name: 'Palantir Technologies', sector: 'Technology', price: 24.61, changePct: 8.7, marketCap: '$54B', pe: '71.0×', high52: 27.5, low52: 13.68, bullish: 49, seed: 97 },
  { ticker: 'RIVN', name: 'Rivian Automotive', sector: 'Consumer', price: 10.94, changePct: -7.3, marketCap: '$10.6B', pe: '—', high52: 28.06, low52: 8.26, bullish: 38, seed: 101 },
  { ticker: 'JPM', name: 'JPMorgan Chase', sector: 'Financials', price: 196.52, changePct: -0.6, marketCap: '$565B', pe: '11.9×', high52: 200.94, low52: 135.19, bullish: 63, seed: 113 },
  { ticker: 'XOM', name: 'Exxon Mobil', sector: 'Energy', price: 113.4, changePct: -1.9, marketCap: '$449B', pe: '12.7×', high52: 123.75, low52: 95.77, bullish: 52, seed: 127 },
  { ticker: 'LLY', name: 'Eli Lilly', sector: 'Healthcare', price: 762.15, changePct: 1.3, marketCap: '$724B', pe: '58.4×', high52: 800.78, low52: 334.58, bullish: 76, seed: 131 },
  { ticker: 'CAT', name: 'Caterpillar', sector: 'Industrials', price: 352.9, changePct: 0.4, marketCap: '$172B', pe: '16.2×', high52: 382.01, low52: 223.76, bullish: 55, seed: 139 },
];

export const TICKERS: readonly string[] = quotes.map((quote) => quote.ticker);
export const quoteFor = (ticker: string): Quote => quotes.find((quote) => quote.ticker === ticker) ?? quotes[0];

/** What the visitor is watching when the app first opens. */
export const initialWatchlist = ['AAPL', 'NVDA', 'TSLA', 'MSFT'];

/** The four charts offered on the Markets screen. */
export const featuredTickers = ['NVDA', 'SMCI', 'META', 'TSLA'];

export const indices = [
  { name: 'S&P 500', value: 5234.18, changePct: 0.87, seed: 3 },
  { name: 'NASDAQ', value: 16428.82, changePct: 1.24, seed: 5 },
  { name: 'DOW', value: 39131.53, changePct: 0.32, seed: 7 },
];

export const sectors: { name: Sector; changePct: number; weight: number }[] = [
  { name: 'Technology', changePct: 2.8, weight: 28 },
  { name: 'Healthcare', changePct: 1.2, weight: 15 },
  { name: 'Financials', changePct: -0.5, weight: 13 },
  { name: 'Consumer', changePct: 0.9, weight: 11 },
  { name: 'Energy', changePct: -1.8, weight: 10 },
  { name: 'Industrials', changePct: 0.3, weight: 9 },
];

export const portfolio = { value: 47832.94, changePct: 3.14, seed: 2 };

// ── Price history ────────────────────────────────────────────────────────────

export type RangeKey = '1D' | '1W' | '1M' | '3M' | '1Y';
export const RANGE_KEYS: readonly RangeKey[] = ['1D', '1W', '1M', '3M', '1Y'];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface RangeSpec {
  /** In words, for a sentence: "over the past month". */
  phrase: string;
  points: number;
  /** How much larger than today's move the move over this range is. */
  spread: number;
  /** How far the line wanders, as a share of the price. */
  wander: number;
  /** What each point is called when the chart is read out or scrubbed. */
  label: (index: number) => string;
}

export const RANGES: Record<RangeKey, RangeSpec> = {
  '1D': {
    phrase: 'today',
    points: 14,
    spread: 1,
    wander: 0.008,
    // Half-hour steps from the open.
    label: (i) => `${String(9 + Math.floor((30 + i * 30) / 60)).padStart(2, '0')}:${(30 + i * 30) % 60 === 0 ? '00' : '30'}`,
  },
  '1W': { phrase: 'this week', points: 10, spread: 1.6, wander: 0.014, label: (i) => `${WEEKDAYS[Math.floor(i / 2)]} ${i % 2 ? 'close' : 'open'}` },
  '1M': { phrase: 'over the past month', points: 22, spread: 2.4, wander: 0.03, label: (i) => `Day ${i + 1}` },
  '3M': { phrase: 'over three months', points: 13, spread: 3.6, wander: 0.05, label: (i) => `Week ${i + 1}` },
  '1Y': { phrase: 'over the past year', points: 12, spread: 6, wander: 0.09, label: (i) => MONTHS[i] },
};

// A small seeded generator, so the same ticker always draws the same line on
// the server, in the browser and on both platforms.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A price history that ends on the current price and starts where the move
 * over the range puts it, wandering in between.
 */
export function history(end: number, changePct: number, seed: number, range: RangeKey): number[] {
  const { points, spread, wander } = RANGES[range];
  const rand = mulberry32(seed * 131 + points);
  // Keep a large one-day move from compounding into something absurd.
  const move = Math.max(-0.6, Math.min(1.5, (changePct / 100) * spread));
  const start = end / (1 + move);

  // A random walk pinned to zero at both ends.
  const walk: number[] = [0];
  for (let i = 1; i < points; i++) walk.push(walk[i - 1] + rand() - 0.5);
  const last = walk[points - 1];
  const bridge = walk.map((value, i) => value - (i / (points - 1)) * last);
  const peak = Math.max(...bridge.map(Math.abs)) || 1;

  return bridge.map((value, i) => {
    const t = i / (points - 1);
    return start + (end - start) * t + (value / peak) * end * wander;
  });
}

export const quoteHistory = (quote: Quote, range: RangeKey) => history(quote.price, quote.changePct, quote.seed, range);

/** The move from the first point to the last, in percent. */
export const moveOf = (series: number[]) => ((series[series.length - 1] - series[0]) / series[0]) * 100;

// ── Formatting ───────────────────────────────────────────────────────────────

const usdFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const numberFormat = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const usd = (value: number) => usdFormat.format(value);
export const plain = (value: number) => numberFormat.format(value);
/** A signed percentage with a true minus sign: +2.4%, −3.2%. */
export const pct = (value: number, digits = 1) => `${value < 0 ? '−' : '+'}${Math.abs(value).toFixed(digits)}%`;
export const signedUsd = (value: number) => `${value < 0 ? '−' : '+'}${usdFormat.format(Math.abs(value))}`;

// ── Alerts ───────────────────────────────────────────────────────────────────

export type AlertPriority = 'critical' | 'warning' | 'info';

export interface MarketAlert {
  id: number;
  priority: AlertPriority;
  icon: string;
  title: string;
  desc: string;
  detail: string;
  time: string;
  /** Which part of the day it belongs to in the list. */
  group: 'Last hour' | 'Earlier today';
  ticker?: string;
}

export const marketAlerts: MarketAlert[] = [
  { id: 1, priority: 'critical', icon: 'trending_down', title: 'TSLA down 5.2% pre-market', desc: 'A sharp move ahead of the quarterly earnings disclosure.', detail: 'Shares fell after reports of slower deliveries in China and heavier competition. Analyst consensus has moved to Hold.', time: '10 min ago', group: 'Last hour', ticker: 'TSLA' },
  { id: 2, priority: 'critical', icon: 'priority_high', title: 'Fed rate decision at 2:00 PM ET', desc: 'The FOMC meeting concludes today with a rate announcement.', detail: 'Markets price a 78% chance of a hold. A hawkish surprise could take 2–3% off growth stocks.', time: '32 min ago', group: 'Last hour' },
  { id: 3, priority: 'warning', icon: 'rocket_launch', title: 'AI sector momentum', desc: 'Supply-chain partners report a 40% rise in Q4 order fulfilment.', detail: 'SMCI and ARM both report stronger demand than expected. Infrastructure spending is running ahead of analyst models.', time: '1 hr ago', group: 'Last hour', ticker: 'SMCI' },
  { id: 4, priority: 'info', icon: 'description', title: 'New filing: AAPL', desc: 'A supplemental 8-K on the services segment.', detail: 'The filing says advertising revenue will be reported separately from App Store services from next fiscal year.', time: '3 hr ago', group: 'Earlier today', ticker: 'AAPL' },
  { id: 5, priority: 'info', icon: 'analytics', title: 'Watchlist: MSFT beat on cloud', desc: 'Cloud revenue came in 12% above consensus.', detail: 'Cloud growth re-accelerated to 31% year on year against estimates of 26%.', time: '5 hr ago', group: 'Earlier today', ticker: 'MSFT' },
];

export interface PriceAlert {
  id: number;
  ticker: string;
  direction: 'above' | 'below';
  price: number;
  enabled: boolean;
}

export const initialPriceAlerts: PriceAlert[] = [
  { id: 1, ticker: 'NVDA', direction: 'above', price: 900, enabled: true },
  { id: 2, ticker: 'TSLA', direction: 'below', price: 160, enabled: true },
];

// ── Copilot ──────────────────────────────────────────────────────────────────

export interface CopilotReply {
  text: string;
  /** How sure the model is, in percent. Shown, never hidden. */
  confidence: number;
  /** How many documents were read to write it. */
  documents: number;
  citations: { source: string; snippet: string }[];
}

export const copilotReplies: CopilotReply[] = [
  {
    text: 'From the latest quarterly filing, AAPL services revenue grew 18.3% quarter on quarter. App Store and cloud subscriptions carried most of it, and the trend looks likely to hold through Q4.',
    confidence: 94,
    documents: 24,
    citations: [
      { source: 'Form 10-Q · Q3', snippet: 'Services revenue reached $23.1B…' },
      { source: 'Earnings call transcript', snippet: 'Management pointed to AI features in services…' },
    ],
  },
  {
    text: 'The latest Fed minutes suggest members are willing to pause if housing data keeps cooling. Bond markets price a 78% probability of a hold at the next meeting.',
    confidence: 78,
    documents: 11,
    citations: [{ source: 'FOMC minutes', snippet: 'Members noted inflation moderating…' }],
  },
  {
    text: 'Three analysts upgraded NVDA this month, citing margin expansion of 340 basis points and a recovering supply chain. Price targets run from $950 to $1,200, with a consensus of $1,050.',
    confidence: 86,
    documents: 17,
    citations: [
      { source: 'Sell-side note · 12 Mar', snippet: 'Upgrading on data-centre demand…' },
      { source: 'Sell-side note · 14 Mar', snippet: 'Gross margin ahead of our model…' },
    ],
  },
];

export const suggestedPrompts = [
  { icon: 'bolt', label: 'Earnings', prompt: 'How did AAPL’s Q3 earnings land?' },
  { icon: 'track_changes', label: 'Macro risks', prompt: 'What are the macro risks for Q4?' },
  { icon: 'topic', label: 'Filings', prompt: 'Summarise this week’s filings on my watchlist' },
  { icon: 'school', label: 'Rates', prompt: 'Where are interest rates heading?' },
];

export const quickActions = [
  { icon: 'bolt', label: 'Earnings', desc: 'This week’s reports', prompt: 'Which companies on my watchlist report earnings this week?' },
  { icon: 'description', label: 'Filings', desc: 'New disclosures', prompt: 'Summarise this week’s filings on my watchlist' },
  { icon: 'analytics', label: 'Research', desc: 'Analyst notes', prompt: 'What changed in analyst ratings for NVDA?' },
  { icon: 'grid_view', label: 'Sectors', desc: 'Heatmap', prompt: null },
] as const;
