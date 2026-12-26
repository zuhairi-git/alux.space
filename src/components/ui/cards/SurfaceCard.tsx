import React from 'react';

interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
}

/** SurfaceCard — a Card with the site's standard space inside. */
export default function SurfaceCard({ children, className = '' }: SurfaceCardProps) {
  return (
    <div className={`theme-card ${className}`}>
      <div className="theme-card-content px-6 py-5">{children}</div>
    </div>
  );
}
