import type { Variants } from "framer-motion";

/** Fade-up reveal for scroll-triggered sections */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Stagger container for card grids */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

/** Pop-up card animation */
export const cardPopVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Default viewport config for scroll reveals */
export const scrollViewport = {
  once: true,
  margin: "-60px 0px -40px 0px" as const,
  amount: 0.12 as const,
};

/** Fluid section entrance — soft and quick */
export const sectionFlowTransition = {
  duration: 1.05,
  ease: [0.22, 0.61, 0.36, 1] as const,
};

/** Section header animation */
export const sectionHeaderVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};
