import type { CSSProperties, ReactNode, Ref } from 'react';
import Image from 'next/image';
import Wall from '@/design-system/space/Wall';
import type { DoorPicture } from './pictures';
import './door.css';

interface DoorwayProps {
  picture: DoorPicture;
  /** It is the first thing on the page. */
  priority?: boolean;
  sizes?: string;
  board?: Ref<HTMLDivElement>;
  view?: Ref<HTMLDivElement>;
  reveal?: Ref<HTMLDivElement>;
  leaf?: Ref<HTMLDivElement>;
  children?: ReactNode;
}

/**
 * A door in a wall, in the shape of the visitor's world, and behind it the picture of a study.
 * The picture hangs close behind the wall and covers the hole; what is in it lights the floor.
 * All of it is decoration: the words beside the door say where it leads.
 */
export default function Doorway({ picture, priority = false, sizes = '100vw', board, view, reveal, leaf, children }: DoorwayProps) {
  const { src, ratio, x, y } = picture;
  return (
    <div ref={board} className="door-board case-board" aria-hidden="true" style={{ '--ratio': ratio, '--x': x, '--y': y } as CSSProperties}>
      <div ref={view} className="case-view">
        <Image src={src} alt="" fill sizes={sizes} priority={priority} />
      </div>
      <div ref={reveal} className="door-far">
        <Wall part="reveal" />
      </div>
      <div ref={leaf} className="door-leaf">
        <span className="door-hinge">
          <Wall part="leaf" />
        </span>
      </div>
      <Wall part="face" />
      <span className="case-light">
        <Image src={src} alt="" fill sizes="384px" />
      </span>
      {children}
    </div>
  );
}
