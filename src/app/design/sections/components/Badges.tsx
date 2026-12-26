import React from 'react';
import Image from 'next/image';
import Badge from '@/components/ui/Badge';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import { SAMPLE_PICTURE } from './sample-picture';

export default function BadgesSection() {
  return (
    <>
      <Samples>
        <Sample name="default" note="A kind or a tag. Plain words, with space between them and nothing around them.">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <Badge>Research</Badge>
            <Badge>Strategy</Badge>
            <Badge>Interface</Badge>
          </div>
        </Sample>
        <Sample name="current" note="The one that is live, open or new. At most one in a group.">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <Badge>2022</Badge>
            <Badge>2023</Badge>
            <Badge variant="current">2024</Badge>
          </div>
        </Sample>
        <Sample name="success, warning, info, error" note="The word says the status. Only an error has a colour.">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <Badge variant="success">Passed</Badge>
            <Badge variant="warning">At risk</Badge>
            <Badge variant="info">Planned</Badge>
            <Badge variant="error">Failed</Badge>
          </div>
        </Sample>
        <Sample name="overlay" note="On a picture the words get a patch of paper to stand on.">
          <div className="relative w-full max-w-xl">
            <Image {...SAMPLE_PICTURE} alt={SAMPLE_PICTURE.alt} className="block w-full" />
            <Badge variant="overlay" className="absolute start-0 bottom-0">
              Game
            </Badge>
          </div>
        </Sample>
        <Sample name="Sizes" note="sm is 15 pixels, md is 17.">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
          </div>
        </Sample>
      </Samples>
      <Usage
        code={`import { Badge } from '@/design-system';

<Badge>Research</Badge>
<Badge variant="current">2024</Badge>
<Badge variant="error">Failed</Badge>
<Badge variant="overlay">Game</Badge>   // on a picture`}
      />
    </>
  );
}
