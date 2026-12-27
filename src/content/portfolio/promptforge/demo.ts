import type { Localized } from '../../schema';
import ar from './demo-copy/ar';
import en from './demo-copy/en';
import fi from './demo-copy/fi';
import type { PromptForgeCopy } from './demo-copy/types';

export type * from './demo-copy/types';

/** The words of the PromptForge studio, one file per language. */
export const promptForgeCopy: Localized<PromptForgeCopy> = { en, fi, ar };
