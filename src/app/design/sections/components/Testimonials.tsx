import React from 'react';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import DemoSection from '../../shared/DemoSection';

const SAMPLES = [
  {
    text: "Ali is a creative product designer. He has this cunning ability to solve complex problem with simple solutions using his design skills. His arts speaks visually, does the job perfectly and leaves a long lasting impression.",
    name: "Fahad M",
    position: "IT Contractor | Travelodge Hotels Limited",
    initials: "FM",
    highlights: ["creative product designer", "solve complex problem with simple solutions", "long lasting impression"],
  },
  {
    text: "Ali is an exceptional and experienced UI/UX designer with more than ten years of professional experience. He always delivers on time and on budget.",
    name: "Constantin Buda",
    position: "CMO at Vidalico Digital",
    initials: "CB",
    highlights: ["exceptional and experienced", "more than ten years", "delivers on time and on budget"],
  },
];

export default function TestimonialsSection() {
  return (
    <DemoSection code={`import { TestimonialCarousel } from '@/design-system';

<TestimonialCarousel testimonials={[
  { text: "...", name: "Fahad M", position: "IT Contractor", highlights: ["creative"] }
]} />`}>
      <div className="py-4 space-y-4">
        <p className="type-ui-body text-muted-foreground">
          Testimonial selectors keep the same avatar shape, avatar size, and name size. Selection is expressed with opacity only.
        </p>
        <TestimonialCarousel testimonials={SAMPLES} autoPlayInterval={5000} />
      </div>
    </DemoSection>
  );
}
