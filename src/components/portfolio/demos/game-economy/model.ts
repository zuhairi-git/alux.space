/**
 * The economy model behind the demo: two small formulas, day by day.
 *
 * Retention is a power law through the day-1 value. The coin balance is what
 * a player earns minus what they spend, when they pay for one upgrade a day
 * and every upgrade costs a little more than the last. Earning grows in a
 * straight line and prices compound, so a balance that runs dry stays at zero.
 */

export const DAYS = 30;
export const START_COINS = 300;
/** Each upgrade costs this many times the one before it. */
export const PRICE_GROWTH = 1.05;
/** The average session length given in the study, in minutes. */
export const SESSION_MINUTES = 28;
/** A day-30 balance worth more upgrades than this counts as piling up. */
export const PILE_UP_UPGRADES = 5;

/** Weekly hours of play, from the persona cards of the study. */
export const PLAYERS = {
  vivian: { from: 5, to: 10 },
  yuki: { from: 10, to: 20 },
  marcus: { from: 15, to: 25 },
  victor: { from: 20, to: 30 },
} as const;

export type PlayerId = keyof typeof PLAYERS;
export const PLAYER_IDS = Object.keys(PLAYERS) as PlayerId[];

export interface Inputs {
  player: PlayerId;
  /** Share of installs that play on day 1, in percent. */
  dayOne: number;
  /** The exponent k: how fast retention falls after day 1. */
  fall: number;
  /** Coins earned per session. */
  coins: number;
  /** Price of the first upgrade, in coins. */
  price: number;
}

export const RANGES = {
  dayOne: { min: 20, max: 60, step: 1 },
  fall: { min: 0.2, max: 1, step: 0.05 },
  coins: { min: 20, max: 200, step: 10 },
  price: { min: 50, max: 300, step: 10 },
} as const;

export const DEFAULTS: Inputs = { player: 'vivian', dayOne: 40, fall: 0.5, coins: 60, price: 120 };

/** The middle of the weekly hours, split into sessions of average length. */
export function sessionsPerDay(player: PlayerId): number {
  const { from, to } = PLAYERS[player];
  return Math.round((((from + to) / 2) * 60) / 7 / SESSION_MINUTES);
}

/** Share of installs still playing on a day, from 0 to 1. */
export function retentionOn(day: number, { dayOne, fall }: Pick<Inputs, 'dayOne' | 'fall'>): number {
  return day === 0 ? 1 : (dayOne / 100) * day ** -fall;
}

export interface Wallet {
  /** Balance at the end of each day, day 0 first. */
  balance: number[];
  /** The first day on which the coins do not cover the upgrade. */
  dryDay: number | null;
  /** Price of the upgrade that would follow on day 31. */
  nextPrice: number;
}

export function walletOver30Days({ player, coins, price }: Pick<Inputs, 'player' | 'coins' | 'price'>): Wallet {
  const income = sessionsPerDay(player) * coins;
  const priceOn = (day: number) => price * PRICE_GROWTH ** (day - 1);
  const balance = [START_COINS];
  let dryDay: number | null = null;
  for (let day = 1; day <= DAYS; day++) {
    const left = balance[day - 1] + income - priceOn(day);
    if (left < 0) dryDay ??= day;
    balance.push(Math.max(0, left));
  }
  return { balance, dryDay, nextPrice: priceOn(DAYS + 1) };
}

const lasts = (inputs: Inputs) => walletOver30Days(inputs).dryDay === null;

/** The lowest pay per session on the slider that lasts 30 days, if any does. */
export function lowestPay(inputs: Inputs): number | null {
  for (let coins = RANGES.coins.min; coins <= RANGES.coins.max; coins += RANGES.coins.step) {
    if (lasts({ ...inputs, coins })) return coins;
  }
  return null;
}

/** The highest first price on the slider that still lasts 30 days, if any does. */
export function highestPrice(inputs: Inputs): number | null {
  for (let price = RANGES.price.max; price >= RANGES.price.min; price -= RANGES.price.step) {
    if (lasts({ ...inputs, price })) return price;
  }
  return null;
}

/** The first round number above every value, so the balance fills its chart. */
export function scaleFor(values: number[]): number {
  const top = Math.max(...values) * 1.1;
  const size = 10 ** Math.floor(Math.log10(top));
  return [1, 2, 5, 10].map((step) => step * size).find((step) => step >= top) ?? top;
}
