'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { localize } from '@/content/schema';
import { gameEconomyCopy } from '@/content/portfolio/game-strategy/demo';
import { Button, LiveRegion, Mark, Segmented, Slider } from '@/design-system';
import DayChart from './game-economy/DayChart';
import { adviceFor, fill, type Format } from './game-economy/advice';
import {
  DAYS,
  DEFAULTS,
  PILE_UP_UPGRADES,
  PLAYER_IDS,
  PLAYERS,
  PRICE_GROWTH,
  RANGES,
  retentionOn,
  scaleFor,
  SESSION_MINUTES,
  sessionsPerDay,
  START_COINS,
  walletOver30Days,
  type Inputs,
  type PlayerId,
} from './game-economy/model';
import { Figure } from './parts';
import type { DemoProps } from './index';

/** The days the study benchmarks: D1, D7 and D30. */
const BENCHMARKS = [1, 7, 30];
const DAY_LIST = Array.from({ length: DAYS + 1 }, (_, day) => day);

/** One half of the economy: a chart and the two settings that shape it. */
function Half({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="rule-t-strong min-w-0 space-y-6 pt-4">
      <header>
        <h4 className="type-h3">{title}</h4>
        <p className="type-body-sm text-quiet">{text}</p>
      </header>
      {children}
    </section>
  );
}

/**
 * GameEconomy — a small free-to-play economy next to a retention curve.
 *
 * Everything on screen is calculated from five inputs (./game-economy/model).
 * One day is read off both charts at once, with a slider or with the pointer.
 */
export default function GameEconomy({ locale }: DemoProps) {
  const copy = localize(gameEconomyCopy, locale);
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const [day, setDay] = useState(7);
  // What to say to a screen reader; empty until a control has been used.
  const [spoken, setSpoken] = useState<'day' | 'results' | null>(null);
  const [message, setMessage] = useState('');

  const format = useMemo<Format>(() => {
    const language = locale === 'fi' ? 'fi-FI' : 'en-US';
    return {
      number: (value, digits = 0) =>
        value.toLocaleString(language, { minimumFractionDigits: digits, maximumFractionDigits: digits }),
      percent: (share) => `${Math.round(share * 100)}%`,
    };
  }, [locale]);

  const change = (patch: Partial<Inputs>) => {
    setInputs((current) => ({ ...current, ...patch }));
    setSpoken('results');
  };

  const retention = DAY_LIST.map((each) => retentionOn(each, inputs));
  const wallet = walletOver30Days(inputs);
  const sessions = sessionsPerDay(inputs.player);
  const name = copy.names[inputs.player];
  const highest = Math.max(...wallet.balance);
  const daysPlayed = retention.reduce((sum, share) => sum + share, 0);
  const advice = adviceFor(inputs, wallet, copy, format);
  const { percent, number } = format;

  const dryValue =
    wallet.dryDay === null ? copy.results.never : fill(copy.results.dryValue, { day: wallet.dryDay });
  const dayText = fill(copy.dayText, { day, share: percent(retention[day]), coins: number(wallet.balance[day]) });

  // Announced once the control has come to rest, not for every step of a drag.
  const latest =
    spoken === 'day'
      ? dayText
      : spoken === 'results'
        ? fill(copy.results.announce, { day30: percent(retention[30]), dry: dryValue })
        : '';
  useEffect(() => {
    const timer = setTimeout(() => setMessage(latest), 500);
    return () => clearTimeout(timer);
  }, [latest]);

  const players = PLAYERS[inputs.player];
  const pay = `${sessions} × ${inputs.coins}`;

  return (
    <div className="space-y-12">
      <LiveRegion message={message} />

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-10">
          <Segmented<PlayerId>
            size="lg"
            label={copy.player}
            options={PLAYER_IDS.map((id) => ({ value: id, label: copy.names[id] }))}
            value={inputs.player}
            onChange={(player) => change({ player })}
          />
          <Button
            type="button"
            variant="tertiary"
            size="sm"
            onClick={() => {
              setDay(7);
              change(DEFAULTS);
            }}
          >
            {copy.reset}
          </Button>
        </div>
        <p data-result="playing" className="mt-1 type-body-sm text-quiet">
          {fill(copy.playing, { name, from: players.from, to: players.to, sessions, minutes: SESSION_MINUTES })}
        </p>
      </div>

      <div className="grid gap-x-14 gap-y-12 @3xl/demo:grid-cols-2">
        <Half title={copy.retention.title} text={copy.retention.text}>
          <DayChart
            values={retention}
            max={1}
            formatTick={percent}
            description={fill(copy.retention.description, {
              d1: percent(retention[1]),
              d7: percent(retention[7]),
              d14: percent(retention[14]),
              d30: percent(retention[30]),
            })}
            axisLabel={copy.axis}
            points={BENCHMARKS.map((each) => ({ day: each, label: `D${each} ${percent(retention[each])}` }))}
            day={day}
            dayLabel={fill(copy.dayLabel, { day, value: percent(retention[day]) })}
            onDay={setDay}
          />
          <Slider
            size="lg"
            label={copy.retention.dayOne}
            {...RANGES.dayOne}
            value={inputs.dayOne}
            valueText={`${inputs.dayOne}%`}
            onChange={(dayOne) => change({ dayOne })}
          />
          <Slider
            size="lg"
            label={copy.retention.fall}
            {...RANGES.fall}
            value={inputs.fall}
            valueText={number(inputs.fall, 2)}
            helperText={copy.retention.fallHelp}
            onChange={(fall) => change({ fall })}
          />
        </Half>

        <Half title={copy.wallet.title} text={copy.wallet.text}>
          <DayChart
            values={wallet.balance}
            max={scaleFor(wallet.balance)}
            formatTick={number}
            description={fill(copy.wallet.description, {
              start: number(START_COINS),
              highest: number(highest),
              highestDay: wallet.balance.indexOf(highest),
              end: number(wallet.balance[DAYS]),
            })}
            axisLabel={copy.axis}
            event={
              wallet.dryDay === null
                ? null
                : { day: wallet.dryDay, label: fill(copy.wallet.dry, { day: wallet.dryDay }) }
            }
            day={day}
            dayLabel={fill(copy.dayLabel, { day, value: number(wallet.balance[day]) })}
            onDay={setDay}
          />
          <Slider
            size="lg"
            label={copy.wallet.coins}
            {...RANGES.coins}
            value={inputs.coins}
            valueText={number(inputs.coins)}
            onChange={(coins) => change({ coins })}
          />
          <Slider
            size="lg"
            label={copy.wallet.price}
            {...RANGES.price}
            value={inputs.price}
            valueText={number(inputs.price)}
            helperText={fill(copy.wallet.priceHelp, { growth: percent(PRICE_GROWTH - 1) })}
            onChange={(price) => change({ price })}
          />
        </Half>
      </div>

      <div className="rule-t-strong grid items-end gap-x-14 gap-y-3 pt-4 @3xl/demo:grid-cols-2">
        <Slider
          size="lg"
          label={copy.day}
          min={0}
          max={DAYS}
          value={day}
          onChange={(next) => {
            setDay(next);
            setSpoken('day');
          }}
        />
        <p data-result="day" className="type-lead nums-tabular">
          {dayText}
        </p>
      </div>

      <section aria-label={copy.results.title} className="space-y-10">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 @4xl/demo:grid-cols-4">
          <Figure
            label={copy.results.day7}
            value={percent(retention[7])}
            note={fill(copy.results.ofDayOne, { share: percent(retention[7] / retention[1]) })}
          />
          <Figure
            label={copy.results.day30}
            value={percent(retention[30])}
            note={fill(copy.results.ofDayOne, { share: percent(retention[30] / retention[1]) })}
          />
          <Figure label={copy.results.daysPlayed} value={number(daysPlayed, 1)} note={copy.results.daysPlayedText} />
          <Figure
            label={copy.results.dry}
            value={dryValue}
            note={
              wallet.dryDay === null
                ? copy.results.neverText
                : fill(copy.results.dryText, { share: percent(retention[wallet.dryDay]) })
            }
          />
        </dl>
        <div data-result="advice" className="space-y-3">
          <h4 className="type-h2">
            <Mark>{advice.title}</Mark>
          </h4>
          <p className="type-lead measure-reading">{advice.text}</p>
        </div>
      </section>

      <section className="rule-t space-y-4 pt-4">
        <h4 className="type-lead font-semibold">{copy.model.title}</h4>
        <div className="grid gap-x-14 gap-y-5 @3xl/demo:grid-cols-2">
          {/* The formulas with the current settings in them. */}
          <pre
            dir="ltr"
            tabIndex={0}
            aria-label={copy.model.title}
            data-result="formula"
            className="self-start overflow-x-auto bg-fill p-4 type-ui-data leading-relaxed"
          >
            <code>
              {`R(d) = ${(inputs.dayOne / 100).toFixed(2)} × d^−${inputs.fall.toFixed(2)}\nR(0) = 1\n`}
              {`B(d) = max(0, B(d−1) + ${pay} − P(d))\nB(0) = ${START_COINS}\n`}
              {`P(d) = ${inputs.price} × ${PRICE_GROWTH}^(d−1)`}
            </code>
          </pre>
          <div className="space-y-2">
            {copy.model.text.map((paragraph) => (
              <p key={paragraph} className="type-body-sm measure-reading text-quiet">
                {fill(paragraph, { start: START_COINS, minutes: SESSION_MINUTES, upgrades: PILE_UP_UPGRADES })}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
