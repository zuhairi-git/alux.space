import Image from 'next/image';
import './room.css';

interface LeadPictureProps {
  src: string;
  /** Says what it shows. Leave it out where the words beside it do. */
  alt?: string;
  sizes: string;
}

/** The large picture an article opens with: plain, without a frame. Always on the first screen. */
export default function LeadPicture({ src, alt = '', sizes }: LeadPictureProps) {
  return (
    <span className="read-picture">
      <Image src={src} alt={alt} fill priority sizes={sizes} />
    </span>
  );
}
