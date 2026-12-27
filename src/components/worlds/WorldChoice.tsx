import React, { type ComponentPropsWithRef } from 'react';
import Sketch from '@/ideas/Sketch';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';

interface WorldChoiceProps extends Omit<ComponentPropsWithRef<'button'>, 'children' | 'name'> {
  world: WorldId;
  /** The light its picture is in. */
  appearance: ResolvedAppearance;
  name: string;
  /** One line about it, or what is happening to it. */
  line: string;
  /** What it says when you are in this world already. Leave it out for the others. */
  here?: string;
}

/** The element a new world opens from: the picture of the choice. */
export const pictureOf = (choice: HTMLElement) => choice.querySelector<HTMLElement>('.world-picture') ?? choice;

/** One world to choose: its idea on its own plain colour, its name and one line. All of it is the button. */
export default function WorldChoice({ world, appearance, name, line, here, ...button }: WorldChoiceProps) {
  return (
    // eslint-disable-next-line design-system/no-raw-html-elements -- a picture with its name under it
    <button type="button" className="world-choice" data-reach-world={world} aria-current={here ? true : undefined} {...button}>
      <span className="world-picture" data-world={world} data-appearance={appearance}>
        <Sketch world={world} />
      </span>
      <span className="world-choice__words">
        <span className="world-choice__name">{name}</span>
        <span className="world-choice__line" role={button['aria-busy'] ? 'status' : undefined}>
          {line}
        </span>
        {here && <span className="world-choice__here">{here}</span>}
      </span>
    </button>
  );
}
