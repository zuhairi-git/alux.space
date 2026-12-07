'use client';
import React from 'react';
import type { Transition, Variants } from 'framer-motion';
import MaterialSymbol from '@/components/ui/MaterialSymbol';

export const Icon = ({ name, className = "" }: { name: string, className?: string }) => (
    <MaterialSymbol className={className}>{name}</MaterialSymbol>
);

export const Sparkline = ({ data, color, width = 80, height = 32 }: { data: number[], color: string, width?: number, height?: number }) => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const points = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`).join(' ');
    return (
        <svg width={width} height={height} className="overflow-visible">
            <defs>
                <linearGradient id={`grad-${color.replace(/[^a-z0-9]/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>
            <polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#grad-${color.replace(/[^a-z0-9]/g, '')})`} />
            <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

// --- Platform-Aware Spring Configs ---
// iOS: Higher damping for controlled, precise feel (Apple HIG)
// Android: Slightly bouncier, expressive motion (Material 3 Expressive)
export const springPresets = {
    ios: {
        snappy: { type: 'spring' as const, stiffness: 500, damping: 35, mass: 0.8 },
        gentle: { type: 'spring' as const, stiffness: 300, damping: 28, mass: 1 },
        bounce: { type: 'spring' as const, stiffness: 400, damping: 22, mass: 0.9 },
        sheet: { type: 'spring' as const, stiffness: 340, damping: 34, mass: 1 },
    },
    android: {
        snappy: { type: 'spring' as const, stiffness: 450, damping: 30, mass: 0.85 },
        gentle: { type: 'spring' as const, stiffness: 280, damping: 24, mass: 1.1 },
        bounce: { type: 'spring' as const, stiffness: 350, damping: 18, mass: 0.95 },
        sheet: { type: 'spring' as const, stiffness: 320, damping: 30, mass: 1 },
    },
} as const;

// --- Directional Tab Transition Variants ---
// Creates dramatic cross-dissolve with perspective-like axis motion
export const getTabTransitionVariants = (direction: number): Variants => ({
    initial: {
        opacity: 0,
        x: direction * 80,
        scale: 0.88,
        rotateY: direction * 8,
    },
    animate: {
        opacity: 1,
        x: 0,
        scale: 1,
        rotateY: 0,
        transition: {
            type: 'spring',
            stiffness: 280,
            damping: 28,
            mass: 0.8,
            opacity: { duration: 0.35, ease: [0.32, 0.72, 0, 1] },
            rotateY: { type: 'spring', stiffness: 200, damping: 25 },
        } as Transition,
    },
    exit: {
        opacity: 0,
        x: direction * -50,
        scale: 0.92,
        rotateY: direction * -5,
        transition: {
            duration: 0.3,
            ease: [0.32, 0.72, 0, 1],
        } as Transition,
    },
});

// --- Enhanced Stagger & Fade Variants ---
export const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
};
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 36, scale: 0.9 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 300, damping: 24, mass: 0.85 },
    },
};

// Scale-in variant for cards and interactive elements
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.75 },
    show: {
        opacity: 1,
        scale: 1,
        transition: { type: 'spring', stiffness: 300, damping: 22, mass: 0.85 },
    },
};

// Slide-in from right for detail panels
export const slideInRight: Variants = {
    hidden: { opacity: 0, x: 50 },
    show: {
        opacity: 1,
        x: 0,
        transition: { type: 'spring', stiffness: 300, damping: 26 },
    },
};

// --- Bottom Sheet Spring ---
export const sheetSpring: Transition = {
    type: 'spring',
    stiffness: 340,
    damping: 32,
    mass: 1,
};

// --- Header Title Transition ---
export const headerSubVariants: Variants = {
    initial: { opacity: 0, y: -12, scale: 0.9 },
    animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.4, ease: [0.32, 0.72, 0, 1] },
    },
    exit: {
        opacity: 0,
        y: 12,
        scale: 0.9,
        transition: { duration: 0.25, ease: [0.32, 0.72, 0, 1] },
    },
};

export const headerTitleVariants: Variants = {
    initial: { opacity: 0, x: -20, scale: 0.9 },
    animate: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.45, delay: 0.06, ease: [0.32, 0.72, 0, 1] },
    },
    exit: {
        opacity: 0,
        x: 16,
        scale: 0.9,
        transition: { duration: 0.25, ease: [0.32, 0.72, 0, 1] },
    },
};

// ─── Utility: Tab index map for direction calculation ────────────────────────
export function getTabDirection<T extends string>(
    tabs: readonly T[],
    from: T,
    to: T,
): number {
    const fromIdx = tabs.indexOf(from);
    const toIdx = tabs.indexOf(to);
    return toIdx > fromIdx ? 1 : -1;
}

export type TabType = 'dashboard' | 'workspaces' | 'copilot' | 'notifications' | 'profile';
