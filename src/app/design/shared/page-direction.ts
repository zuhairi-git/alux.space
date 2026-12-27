import { createContext } from 'react';
import type { Direction } from '../SectionList';

/** Which way the pages of the design system run now. The switch is in the list of sections. */
export const PageDirection = createContext<Direction>('ltr');
