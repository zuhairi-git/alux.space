import type { Sample } from '../types';

/** The same screen in both scripts. A page shows its own, and turns into the other one. */
export const english: Sample = { title: 'Your turn is next.', body: 'The doctor will see you in about ten minutes.', action: 'I’m here' };
export const arabic: Sample = { title: 'دورك هو التالي.', body: 'ستستقبلك الطبيبة بعد نحو عشر دقائق.', action: 'أنا هنا' };

export const inArabic = { lang: 'ar', label: 'العربية', sample: arabic } as const;
export const inEnglish = { lang: 'en', label: 'English', sample: english } as const;
