import type { CSSProperties } from 'react';
import Image from 'next/image';
import './room.css';

interface HungProps {
  src: string;
  sizes: string;
  /** Leave it out where the words beside the picture say what it is of. */
  alt?: string;
  /** Width / height of what is shown of it. */
  ratio?: string;
  priority?: boolean;
  className?: string;
}

/** A picture in a thin frame on the wall. */
export default function Hung({ src, sizes, alt = '', ratio, priority = false, className = '' }: HungProps) {
  return (
    <span className={`read-frame ${className}`} style={ratio ? ({ '--ratio': ratio } as CSSProperties) : undefined}>
      <span>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </span>
    </span>
  );
}
