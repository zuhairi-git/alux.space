import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { CaseStudy, Project } from '@/content/schema';
import { localize } from '@/content/schema';
import type { Piece, Print as PrintSource } from './pieces';

/** What the study says about its pictures, in the language it is written in. */
interface Words {
  project: Project;
  study: CaseStudy;
  /** Set when the study is in another language than the page. */
  lang?: string;
}

function altOf({ src, prototype, from = src }: PrintSource, { project, study }: Words): string {
  const running = project.prototypes?.find(({ id }) => id === prototype);
  if (running) return `${localize(project.title, 'en')}, ${running.label}`;
  const pictures = study.chapters.flatMap(({ blocks }) => blocks.flatMap((block) => (block.type === 'gallery' ? block.items : [])));
  // A photograph that only sets the mood says nothing the name below it doesn't.
  return pictures.find((picture) => picture.src === from)?.alt ?? '';
}

function Framed({ print, words, sizes }: { print: PrintSource; words: Words; sizes: string }) {
  if (print.phone) {
    return (
      <span className="work-phone" style={{ '--ratio': print.ratio } as CSSProperties}>
        <span className="work-screen">
          <Image src={print.src} alt={altOf(print, words)} lang={words.lang} fill sizes={sizes} loading="lazy" />
        </span>
      </span>
    );
  }
  return (
    <span className="work-frame">
      <span className="work-print" style={{ '--ratio': print.ratio } as CSSProperties}>
        <Image src={print.src} alt={altOf(print, words)} lang={words.lang} fill sizes={sizes} loading="lazy" style={{ objectPosition: print.at }} />
      </span>
    </span>
  );
}

/** What shows a work: a picture, or the screens of an app on one sheet. */
export default function Print({ piece, words }: { piece: Piece; words: Words }) {
  if (piece.screens) {
    return (
      <span className="work-frame work-frame--screens" data-project={words.project.slug}>
        {piece.screens.map(([prototype, light]) => {
          const print = { src: `/images/previews/${prototype}-${light}.webp`, ratio: '392 / 800', prototype, phone: true };
          return <Framed key={print.src} print={print} words={words} sizes="(max-width: 767px) 28vw, 15vw" />;
        })}
      </span>
    );
  }
  if (!piece.print) return null;
  return (
    <>
      <Framed
        print={piece.print}
        words={words}
        sizes={piece.shape === 'tall' ? '(max-width: 767px) 46vw, 24vw' : piece.grand ? '(max-width: 767px) 92vw, 72vw' : '(max-width: 767px) 92vw, 52vw'}
      />
      {piece.second && (
        <span className="work-second" style={{ '--share': piece.second.share } as CSSProperties}>
          <Framed print={piece.second} words={words} sizes="(max-width: 767px) 38vw, 21vw" />
        </span>
      )}
    </>
  );
}
