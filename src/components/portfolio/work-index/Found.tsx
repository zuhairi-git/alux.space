import Mark from '@/components/ui/Mark';
import { splitMatch } from './find';

/** A text with the letters that were typed in the accent colour. */
export default function Found({ text, query }: { text: string; query: string }) {
  const parts = splitMatch(text, query);
  if (!parts) return text;
  return (
    <>
      {parts[0]}
      {/* No side bearing: it would pull the letters of an Arabic word apart. */}
      <Mark className="mx-0 px-0">{parts[1]}</Mark>
      {parts[2]}
    </>
  );
}
