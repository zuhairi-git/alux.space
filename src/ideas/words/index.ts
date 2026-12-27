import type { Locale } from '@/i18n';
import type { IdeaWords } from '../types';
import ar from './ar';
import da from './da';
import de from './de';
import en from './en';
import es from './es';
import fa from './fa';
import fi from './fi';
import sv from './sv';

/** The words of the ideas, per language. Read on the server only: the page gets its own language. */
const words: Record<Locale, IdeaWords> = { en, fi, ar, fa, sv, de, es, da };

export const ideaWords = (locale: string): IdeaWords => words[locale as Locale] ?? en;
