'use client';

import React from 'react';
import { Glyph } from './DeviceApp';

interface PlatformListProps {
  /** A short heading above the group. */
  header?: string;
  /** A note below the group. */
  footer?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * A group of rows.
 *
 * iOS: an inset grouped list. One rounded container, hairline separators that
 * start at the text, and a chevron on rows that lead somewhere.
 *
 * Android: separate list items, two pixels apart, with the group's outer
 * corners rounded. No separators and no chevrons.
 */
export function PlatformList({ header, footer, children, className = '' }: PlatformListProps) {
  return (
    <section className={className}>
      {header && <h3 className="dk-list-header dt-section">{header}</h3>}
      <div className="dk-list-rows">{children}</div>
      {footer && <p className="dk-list-footer dt-footnote">{footer}</p>}
    </section>
  );
}

interface PlatformListRowProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** An icon tile or avatar before the text. */
  leading?: React.ReactNode;
  /** A value, badge or control after the text. */
  trailing?: React.ReactNode;
  onPress?: () => void;
  /** iOS only: show the chevron. Defaults to on for rows that can be pressed. */
  chevron?: boolean;
  /** For a row that opens something below itself. */
  expanded?: boolean;
  /** Let the subtitle wrap instead of ending in an ellipsis. */
  wrap?: boolean;
}

export function PlatformListRow({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  chevron,
  expanded,
  wrap = false,
}: PlatformListRowProps) {
  const showChevron = chevron ?? Boolean(onPress);

  const content = (
    <>
      {leading && <span className="dk-row-leading">{leading}</span>}
      <span className="dk-row-main">
        <span className="dk-row-text">
          <span className="dk-row-title dt-body" style={wrap ? undefined : { whiteSpace: 'nowrap' }}>
            {title}
          </span>
          {subtitle && (
            <span className="dk-row-subtitle dt-footnote" style={wrap ? undefined : { whiteSpace: 'nowrap' }}>
              {subtitle}
            </span>
          )}
        </span>
        {(trailing || showChevron) && (
          <span className="dk-row-trailing dt-callout">
            {trailing}
            {showChevron && (
              <span className="dk-row-chevron">
                <Glyph name={expanded === undefined ? 'chevron_right' : expanded ? 'expand_less' : 'expand_more'} size={13} />
              </span>
            )}
          </span>
        )}
      </span>
    </>
  );

  if (onPress) {
    return (
      <button type="button" className="dk-row" onClick={onPress} aria-expanded={expanded}>
        {content}
      </button>
    );
  }
  return <div className="dk-row">{content}</div>;
}
