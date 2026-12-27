'use client';

import type { ComponentType } from 'react';
import { useWorld } from '@/context/WorldContext';
import { WORLDS } from '@/worlds/registry';
import type { IdeaWords } from './types';
import { useIdea } from './useIdea';
import './ideas.css';

/**
 * The idea of the world you are in, to play with. Its title and what to do are in the page for all
 * worlds, and the stylesheet shows the current one, so they are right before any script runs.
 */
export default function Idea({ words, direction }: { words: IdeaWords; direction: 1 | -1 }) {
  const { world } = useWorld();
  const idea = useIdea(world);
  // The words and the stage come from the same world, which TypeScript cannot see here.
  const Stage = idea?.Stage as ComponentType<{ words: unknown; direction: 1 | -1 }> | undefined;
  return (
    <div className="idea">
      {WORLDS.map(({ id }) => (
        <div key={id} className="idea-words" data-idea={id}>
          <h2 className="idea-title">{words[id].title}</h2>
          <p className="idea-hint">{words[id].hint}</p>
        </div>
      ))}
      <div className="idea-stage" data-stage={world}>
        {Stage && <Stage key={world} words={words[world]} direction={direction} />}
      </div>
    </div>
  );
}
