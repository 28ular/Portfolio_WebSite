import type { Transition, Variants } from 'motion/react';

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const motionTokens = {
  duration: {
    fast: 0.2,
    normal: 0.45,
    hero: 0.65,
  },
  ease: EASE_SMOOTH,
} as const;

export const springs = {
  snappy: { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 },
  scroll: { stiffness: 260, damping: 32, restDelta: 0.001 },
} as const satisfies Record<string, Transition>;

export const VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.normal,
      ease: motionTokens.ease,
    },
  },
};

export const heroLineItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.hero,
      ease: motionTokens.ease,
    },
  },
};

export const TACTILE_BUTTON = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: { duration: motionTokens.duration.fast, ease: motionTokens.ease },
} as const;
