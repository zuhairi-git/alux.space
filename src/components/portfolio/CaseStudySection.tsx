import React from 'react';
import Icon from '@/components/ui/Icon';

interface CaseStudySectionProps {
  title: string;
  icon?: string;
  number?: number;
  id?: string;
  children: React.ReactNode;
  /**
   * `project` (the default) marks the section with the project accent from
   * the surrounding ProjectScope. `neutral` leaves it in the house colours,
   * for a section that should recede. Older values such as "primary" are
   * treated as `project`.
   */
  accent?: 'project' | 'neutral' | (string & {});
  className?: string;
  showDivider?: boolean;
}

/**
 * CaseStudySection — one numbered chapter.
 *
 * It renders on the server and its entrance is a CSS scroll animation
 * (`chapter-rise` in globals.css), so the text is in the page and visible
 * before any JavaScript has run.
 */
export default function CaseStudySection({
  title,
  icon,
  number,
  id,
  children,
  accent = 'project',
  className = '',
  showDivider = true,
}: CaseStudySectionProps) {
  const neutral = accent === 'neutral';
  // A numbered section is a chapter. Its id comes from its position, not its
  // translated title, so a link to a chapter works in every language.
  const isChapter = number !== undefined;
  const chapterNumber = isChapter ? String(number).padStart(2, '0') : undefined;
  const sectionId =
    id || (isChapter ? `chapter-${number}` : title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));

  return (
    <section
      id={sectionId}
      // Read by <ChapterRail>, which lists every chapter on the page.
      data-chapter={chapterNumber}
      data-chapter-title={isChapter ? title : undefined}
      className={`chapter-rise mb-16 md:mb-24 relative scroll-mt-28 ${className}`}
    >
      {showDivider && (
        <div className="relative max-w-5xl mx-auto mb-8 pb-4 border-b border-[var(--border-subtle)] flex items-end justify-between gap-4">
          {/* A short length of the project accent on the section rule. */}
          {!neutral && (
            <span
              aria-hidden="true"
              className="absolute -bottom-px start-0 h-0.5 w-12 rounded-full bg-[var(--project-accent)]"
            />
          )}
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              {number !== undefined ? (
                <span className="editorial-kicker nums-tabular" data-accent={neutral ? 'neutral' : undefined}>
                  {chapterNumber}
                </span>
              ) : (
                icon && <Icon name={icon} size="xs" tone="primary" />
              )}
            </div>
            <h2 className="type-h2 text-[var(--foreground)]">{title}</h2>
          </div>
          {icon && number !== undefined && (
            <span
              className={`hidden sm:inline-flex h-10 w-10 rounded-xl items-center justify-center shrink-0 ${
                neutral
                  ? 'bg-[var(--surface-2)] text-[var(--muted-foreground)]'
                  : 'bg-[var(--project-tint)] text-[var(--project-accent)]'
              }`}
            >
              <Icon name={icon} size="sm" />
            </span>
          )}
        </div>
      )}

      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

/** Used only by studies that are not yet written as content. */
export const CaseStudyItem: React.FC<{
  children: React.ReactNode;
  accent?: string;
  className?: string;
}> = ({ children, className = '' }) => <div className={className}>{children}</div>;
