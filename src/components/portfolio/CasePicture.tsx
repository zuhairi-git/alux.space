import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { CasePicture as Picture } from './pictures';

interface CasePictureProps {
  picture: Picture;
  sizes: string;
  /** Leave it out where the words beside it say what it is of. */
  alt?: string;
  /** Language of the alt text, where it is not that of the page. */
  lang?: string;
  /** It is on the first screen. */
  priority?: boolean;
}

/** The picture of a study, whole and plain. */
export default function CasePicture({ picture: { src, ratio }, sizes, alt = '', lang, priority }: CasePictureProps) {
  return (
    <div className="case-picture" style={{ '--ratio': ratio } as CSSProperties}>
      <Image src={src} alt={alt} lang={lang} fill sizes={sizes} priority={priority} />
    </div>
  );
}
