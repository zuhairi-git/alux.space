import React from 'react';
import { marked } from '@/utils/marked';

interface QuoteBlockProps {
  /** The quotation. In a string, `==phrase==` highlights the words that matter. */
  quote: React.ReactNode;
  author?: string;
  /** `default` sets it large under a rule; `simple` at lead size; `minimal` without the rule. */
  variant?: 'default' | 'simple' | 'minimal';
  /** URL of the source. */
  cite?: string;
  /** Language of the quotation, when it is not the page's. */
  lang?: string;
}

/** QuoteBlock — someone's words, set as text and not as a card. */
export default function QuoteBlock({ quote, author, variant = 'default', cite, lang }: QuoteBlockProps) {
  return (
    <figure className={variant === 'minimal' ? '' : 'rule-t-strong pt-5'}>
      <blockquote
        cite={cite}
        lang={lang}
        className={variant === 'default' ? 'type-h2 font-normal text-balance' : 'type-lead measure-lead'}
      >
        {typeof quote === 'string' ? marked(quote) : quote}
      </blockquote>
      {author && <figcaption className="mt-4 type-body-sm text-[var(--muted-foreground)]">{author}</figcaption>}
    </figure>
  );
}
