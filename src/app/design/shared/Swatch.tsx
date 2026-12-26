import React from 'react';
import CopyButton from './CopyButton';
import { CAPTION } from './caption';

/** One token as a small sample with its name under it. */
export default function Swatch({
  token,
  label,
  description,
  sampleClassName,
  sampleStyle,
}: {
  token: string;
  label: string;
  description?: string;
  sampleClassName: string;
  sampleStyle: React.CSSProperties;
}) {
  return (
    <CopyButton text={token} className="flex flex-col items-center gap-1 text-center max-sm:min-w-11">
      <span aria-hidden="true" className={`block ${sampleClassName}`} style={sampleStyle} />
      <span className={`type-ui-meta leading-tight ${CAPTION}`}>{label}</span>
      {description && <span className={`type-ui-meta leading-tight -mt-0.5 ${CAPTION}`}>{description}</span>}
    </CopyButton>
  );
}
