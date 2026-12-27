import type { ComponentType } from 'react';
import type { WorldId } from '@/worlds/types';

/**
 * Each world is one idea about how Ali works, which the visitor plays through:
 *
 *   original     a knot that is pulled into one line     complexity becomes clarity
 *   nebula       hundreds of voices that find an order   listening, then deciding
 *   multiverse   one thought in any appearance           what a design system is
 *   trisolaris   people, business, technology in balance a product owner's work
 */
export type Sample = { title: string; body: string; action: string };

export type IdeaWords = {
  /** `steps`: how Ali works, in order. `grip`: names the end of the thread for a screen reader. `done`: said when it is straight. */
  original: { title: string; hint: string; steps: readonly [string, string, string, string, string]; grip: string; done: string };
  /** `questions` are the four buttons. `themes` run from the largest to the smallest. `note` says that the voices are made up. */
  nebula: {
    title: string; hint: string; note: string; ask: string;
    questions: readonly [string, string, string, string];
    themes: readonly [string, string, string, string, string];
    /** What gets built: the words on the screen of the product, and why. {{count}} is the size of the largest theme. */
    answer: string; because: string;
  };
  /** `turned`: the reality in the other script. Its own label and sample are in that script. */
  multiverse: {
    title: string; hint: string; seam: string; choose: string;
    realities: { web: string; phone: string; comic: string };
    sample: Sample;
    turned: { lang: 'ar' | 'en'; label: string; sample: Sample };
  };
  /** `pulling` has {{a}} and {{b}}: the two that are closest together. `move` names a body to drag: {{name}}. */
  trisolaris: { title: string; hint: string; people: string; business: string; technology: string; product: string; move: string; balanced: string; pulling: string };
};

export type StageProps<World extends WorldId> = {
  words: IdeaWords[World];
  /** 1 in a page that reads from left to right, -1 in one that reads from right to left. */
  direction: 1 | -1;
};
export type StageComponent<World extends WorldId> = ComponentType<StageProps<World>>;

/** The colours of the world the canvas stands in, as CSS colours. */
export type Colours = {
  ink: string; soft: string; accent: string; onAccent: string; paper: string; shade: string;
  /** Up to three more colours of this world. */
  trim: readonly [string, string, string];
};

export type Frame = {
  ctx: CanvasRenderingContext2D;
  /** In CSS pixels. The canvas is cleared before every frame. */
  width: number;
  height: number;
  /** Seconds that something has been moving, and since the last frame. */
  time: number;
  step: number;
  /** The visitor wants no motion: draw where things end up, not the way there. */
  still: boolean;
  colours: Colours;
};
/** Draws one frame. Return true to be asked for the next one. */
export type Draw = (frame: Frame) => boolean | void;
