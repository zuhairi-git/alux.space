'use client';

import React, { useContext } from 'react';
import Idea from '@/ideas/Idea';
import words from '@/ideas/words/en';
import { PageDirection } from './page-direction';

/** The idea of the world you are in, to play with. In English, like all of these pages. */
export default function WorldIdea() {
  return <Idea words={words} direction={useContext(PageDirection) === 'rtl' ? -1 : 1} />;
}
