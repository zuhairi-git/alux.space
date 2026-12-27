'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Button, { ButtonIcon } from '@/components/ui/Button';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import { SAMPLE_PICTURE } from './sample-picture';

export default function ButtonsSection() {
  const [pressed, setPressed] = useState(true);

  return (
    <>
      <Samples>
        <Sample name="primary" note="The one main action of a page, a form or a tool. It has the accent of the world.">
          <Button>Send the message</Button>
        </Sample>
        <Sample name="secondary" note="Everything else that needs a button: words on a hairline.">
          <Button variant="secondary">Start again</Button>
        </Sample>
        <Sample name="tertiary" note="The same without the line until you reach for it, for the smallest actions.">
          <Button variant="tertiary">Show the calculation</Button>
        </Sample>
        <Sample name="icon" note="An icon only. It needs an aria-label.">
          <div className="flex gap-2">
            <Button variant="icon" aria-label="Search">
              <ButtonIcon name="search" emphasis="icon-only" />
            </Button>
            <Button variant="icon" aria-label="Close">
              <ButtonIcon name="close" emphasis="icon-only" />
            </Button>
          </div>
        </Sample>
        <Sample name="overlay" note="On a picture: the colour of the page.">
          <div className="relative w-full max-w-xl">
            <Image {...SAMPLE_PICTURE} alt={SAMPLE_PICTURE.alt} className="block w-full" />
            <Button variant="overlay" className="absolute start-0 bottom-0">
              Open the picture
            </Button>
          </div>
        </Sample>
        <Sample name="Pressed" note="With aria-pressed a button is on or off. When it is on, the line has the accent.">
          <Button variant="secondary" aria-pressed={pressed} onClick={() => setPressed(!pressed)}>
            Compare with last year
          </Button>
        </Sample>
        <Sample name="Sizes" note="sm, md and lg: 44, 48 and 56 pixels high. Nothing is lower than 44.">
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </Sample>
        <Sample name="With an icon" note="Before the words if it says what the action does, after them if it says where it goes.">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="secondary" leftIcon={<ButtonIcon name="download" />}>
              Download
            </Button>
            <Button variant="secondary" rightIcon={<ButtonIcon name="arrow_forward" />}>
              Next step
            </Button>
          </div>
        </Sample>
        <Sample name="Busy and disabled" note="Neither can be pressed.">
          <div className="flex flex-wrap items-center gap-4">
            <Button loading>Sending</Button>
            <Button disabled>Send the message</Button>
          </div>
        </Sample>
      </Samples>
      <Usage
        code={`import { Button, ButtonIcon } from '@/design-system';
import { getButtonClassName } from '@/components/ui/button-classes';

<Button onClick={send} loading={sending}>Send the message</Button>
<Button variant="secondary" leftIcon={<ButtonIcon name="download" />}>Download</Button>
<Button variant="icon" aria-label="Close"><ButtonIcon name="close" emphasis="icon-only" /></Button>

// A link that looks like a button
<Link href="/en/portfolio" className={getButtonClassName({ variant: 'secondary' })}>Portfolio</Link>`}
      />
    </>
  );
}
