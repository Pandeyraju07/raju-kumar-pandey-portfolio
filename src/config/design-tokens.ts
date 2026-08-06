export const motionTokens = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  easeInOut: [0.45, 0, 0.55, 1] as const,
  duration: {
    fast: 0.25,
    base: 0.45,
    slow: 0.75,
  },
  spring: {
    soft: { stiffness: 180, damping: 22, mass: 0.5 },
    snappy: { stiffness: 260, damping: 20, mass: 0.4 },
  },
} as const;

export const layoutTokens = {
  maxWidth: {
    narrow: "48rem",
    default: "72rem",
    wide: "80rem",
  },
  sectionY: {
    mobile: "5rem",
    desktop: "7rem",
  },
} as const;
