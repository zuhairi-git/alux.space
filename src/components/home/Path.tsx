import React from 'react';
import type { HomeLocaleCopy } from '@/data/homeCopy';

/** The way here, the oldest first. Every job stands a step higher than the one before it. */
export default function Path({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <section id="path" aria-labelledby="path-title" className="home-section home-path">
      <h2 id="path-title" className="home-title">
        <span className="sr-only">{copy.careerHeading}: </span>
        {copy.path.title}
      </h2>
      <ol className="home-steps">
        {copy.career.toReversed().map(({ role, company, period, points }) => (
          <li key={period} className="home-step">
            <p className="home-year" aria-hidden="true">
              {period.match(/\d{4}/)?.[0]}
            </p>
            <div>
              <h3 className="home-role">{role}</h3>
              <p className="home-place">
                <bdi>{company}</bdi>
                <br />
                <bdi>{period}</bdi>
              </p>
              {points.map((point) => (
                <p key={point} className="home-deed">
                  {point}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
