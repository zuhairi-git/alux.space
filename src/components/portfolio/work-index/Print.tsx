import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { CaseStudy, Project } from '@/content/schema';
import { localize } from '@/content/schema';
import Door from './Door';
import type { Piece, Print as PrintSource } from './pieces';

/** What the study says about its pictures, in the language it is written in. */
interface Words {
  project: Project;
  study: CaseStudy;
  /** Set when the study is in another language than the page. */
  lang?: string;
}

function altOf({ src, prototype }: PrintSource, { project, study }: Words): string {
  const running = project.prototypes?.find(({ id }) => id === prototype);
  if (running) return `${localize(project.title, 'en')}, ${running.label}`;
  const pictures = study.chapters.flatMap(({ blocks }) => blocks.flatMap((block) => (block.type === 'gallery' ? block.items : [])));
  // A photograph that only sets the mood says nothing the name below it doesn't.
  return pictures.find((picture) => picture.src === src)?.alt ?? '';
}

function Framed({ print, words, sizes }: { print: PrintSource; words: Words; sizes: string }) {
  return (
    <span className={`work-frame ${print.mat ? 'work-frame--mat' : ''}`}>
      <span className="work-print" style={{ '--ratio': print.ratio } as CSSProperties}>
        <Image src={print.src} alt={altOf(print, words)} lang={words.lang} fill sizes={sizes} loading="lazy" style={{ objectPosition: print.at }} />
      </span>
    </span>
  );
}

/** What hangs on the wall: a picture in its frame, the screens of an app on one sheet, or a door that stands open. */
export default function Print({ piece, words }: { piece: Piece; words: Words }) {
  if (piece.shape === 'door') return <Door />;
  if (piece.screens) {
    return (
      <span className="work-frame work-frame--screens" style={{ '--screens': piece.screens.length } as CSSProperties}>
        {piece.screens.map(([prototype, light]) => {
          const print = { src: `/images/previews/${prototype}-${light}.webp`, ratio: '392 / 800', prototype };
          return (
            <span key={print.src} className="work-screen">
              <Image src={print.src} alt={altOf(print, words)} lang={words.lang} width={392} height={800} sizes="(max-width: 767px) 28vw, 15vw" loading="lazy" />
            </span>
          );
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
