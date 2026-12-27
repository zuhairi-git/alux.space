import React from 'react';
import Avatar from '@/components/ui/Avatar';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function AvatarsSection() {
  return (
    <>
      <Samples>
        <Sample name="Sizes" note="sm, md, lg and xl: 32, 40, 56 and 80 pixels.">
          <div className="flex items-end gap-5">
            <Avatar initials="SM" size="sm" />
            <Avatar initials="MD" size="md" />
            <Avatar initials="LG" size="lg" />
            <Avatar initials="XL" size="xl" />
          </div>
        </Sample>
        <Sample name="Without a picture" note="Initials if there are any, otherwise an icon.">
          <div className="flex items-center gap-5">
            <Avatar initials="AZ" size="lg" />
            <Avatar size="lg" />
          </div>
        </Sample>
        <Sample name="With a status" note="A screen reader hears the word. On screen, write it beside the picture as well.">
          <ul className="type-ui-body flex flex-wrap items-center gap-x-10 gap-y-4">
            {(['online', 'away', 'offline'] as const).map((status) => (
              <li key={status} className="flex items-center gap-3">
                <Avatar initials={status.slice(0, 2)} size="lg" status={status} />
                {status}
              </li>
            ))}
          </ul>
        </Sample>
      </Samples>
      <Usage
        code={`import { Avatar } from '@/design-system';

<Avatar src="/images/person.jpg" alt="Name" size="lg" />
<Avatar initials="AZ" size="md" status="online" />
<Avatar size="sm" />   // an icon`}
      />
    </>
  );
}
