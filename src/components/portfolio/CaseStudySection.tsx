'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { stagger, transition as t } from '@/design-system';
import Icon from '@/components/ui/Icon';

interface CaseStudySectionProps {
  title: string;
  icon?: string;
  number?: number;
  id?: string;
  children: React.ReactNode;
  accent?: string;
  className?: string;
  showDivider?: boolean;
}

const CaseStudySection: React.FC<CaseStudySectionProps> = ({
  title,
  icon,
  number,
  id,
  children,
  className = '',
  showDivider = true,
}) => {
  const sectionId = id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <motion.section
      id={sectionId}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 md:mb-24 relative ${className}`}
    >
      {showDivider && (
        <div className="max-w-5xl mx-auto mb-8 pb-4 border-b border-[var(--border-subtle)] flex items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              {number !== undefined ? (
                <span className="editorial-kicker">
                  {number < 10 ? `0${number}` : number} · SECTION
                </span>
              ) : (
                icon && <Icon name={icon} size="xs" tone="primary" />
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              {title}
            </h2>
          </div>
          {icon && number !== undefined && (
            <span className="hidden sm:inline-flex h-10 w-10 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] items-center justify-center shrink-0">
              <Icon name={icon} size="sm" />
            </span>
          )}
        </div>
      )}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger.fast,
            },
          },
        }}
        className="max-w-5xl mx-auto"
      >
        {children}
      </motion.div>
    </motion.section>
  );
};

export const CaseStudyItem: React.FC<{
  children: React.ReactNode;
  accent?: string;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 12 },
      visible: {
        opacity: 1,
        y: 0,
        transition: t.enter,
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export default CaseStudySection;
