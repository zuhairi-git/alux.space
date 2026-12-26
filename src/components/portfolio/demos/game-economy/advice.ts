import type { GameEconomyCopy } from '@/content/portfolio/game-strategy/demo';
import { DAYS, highestPrice, lowestPay, PILE_UP_UPGRADES, retentionOn, type Inputs, type Wallet } from './model';

/** Puts values into a line of copy: "Day {day}" with { day: 7 } is "Day 7". */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}

export interface Format {
  number: (value: number, digits?: number) => string;
  percent: (share: number) => string;
}

/**
 * What the current settings mean, and the setting that would change it. The
 * figures in the advice are found by running the model again, not written by
 * hand, so moving the slider to them does what the sentence says.
 */
export function adviceFor(inputs: Inputs, wallet: Wallet, copy: GameEconomyCopy, format: Format) {
  const { advice, names } = copy;
  const name = names[inputs.player];
  const end = wallet.balance[DAYS];
  const pay = lowestPay(inputs);
  const price = highestPrice(inputs);
  const settings = {
    coins: pay === null ? '' : format.number(pay),
    price: price === null ? '' : format.number(price),
  };

  if (wallet.dryDay !== null) {
    const fix =
      pay !== null && price !== null
        ? advice.fixBoth
        : pay !== null
          ? advice.fixCoins
          : price !== null
            ? advice.fixPrice
            : advice.fixTogether;
    const share = format.percent(retentionOn(wallet.dryDay, inputs));
    return {
      icon: 'warning',
      title: advice.dryTitle,
      text: `${fill(advice.dry, { name, day: wallet.dryDay, share })} ${fill(fix, settings)}`,
    };
  }

  const upgrades = end / wallet.nextPrice;
  if (upgrades > PILE_UP_UPGRADES) {
    // A price already as high as it can go leaves the pay to change.
    const change = price !== null && price > inputs.price ? advice.pilePrice : advice.pileCoins;
    return {
      icon: 'info',
      title: advice.pileTitle,
      text: `${fill(advice.pile, { name, times: format.number(Math.floor(upgrades)) })} ${fill(change, settings)}`,
    };
  }

  return {
    icon: 'check_circle',
    title: advice.holdsTitle,
    text: fill(advice.holds, { coins: format.number(end), price: format.number(wallet.nextPrice) }),
  };
}
