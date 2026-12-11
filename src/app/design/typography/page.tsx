import { collectStressCopy } from './copy';
import Specimen from './Specimen';

/**
 * Typography specimen: every type role, in every world and every language the
 * site ships, with the values the browser computed printed beside it. The
 * stress tests use the site's real copy, picked here when the page is built
 * (copy.ts); everything interactive lives in Specimen.tsx.
 */
export default function TypographySpecimenPage() {
  return <Specimen stress={collectStressCopy()} />;
}
