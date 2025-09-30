// src/utils/typography.js

export const PRIMARY_FONT_FAMILY =
  'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", sans-serif';
export const SECONDARY_FONT_FAMILY =
  'Lora, Georgia, serif'; // A more elegant serif for secondary text/headings

export const FONT_SIZES = {
  // A more expansive and refined scale for better hierarchy
  xs: '0.75rem',   // 12px - Fine print, captions
  sm: '0.875rem',  // 14px - Helper text, small details
  base: '1rem',    // 16px - Standard body text
  lg: '1.125rem',  // 18px - Slightly emphasized text
  xl: '1.25rem',   // 20px - Subheadings
  '2xl': '1.5rem', // 24px - Section titles
  '3xl': '1.875rem',// 30px - Major headings
  '4xl': '2.25rem', // 36px - Large titles
  '5xl': '3rem',    // 48px - Page titles, hero text
  '6xl': '3.75rem', // 60px - Extra large headlines
  '7xl': '4.5rem',  // 72px - Brand statements
};

export const LINE_HEIGHTS = {
  none: 1,         // No extra leading
  tight: 1.25,     // For headings
  normal: 1.5,     // For body text, optimal readability
  relaxed: 1.75,   // For comfortable reading, e.g., long paragraphs
};

export const FONT_WEIGHTS = {
  thin: 100,       // Very light
  extralight: 200, // Extra light
  light: 300,      // Common light
  regular: 400,    // Standard
  medium: 500,     // Slightly bolder, good for emphasis
  semibold: 600,   // Stronger emphasis, sub-headings
  bold: 700,       // Main headings, strong emphasis
  extrabold: 800,  // Very strong
  black: 900,      // Heaviest
};

// Add a typography scale for consistent heading styles
export const HEADING_STYLES = {
  h1: {
    fontSize: FONT_SIZES['5xl'],
    fontWeight: FONT_WEIGHTS.extrabold,
    lineHeight: LINE_HEIGHTS.tight,
    fontFamily: PRIMARY_FONT_FAMILY,
  },
  h2: {
    fontSize: FONT_SIZES['4xl'],
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: LINE_HEIGHTS.tight,
    fontFamily: PRIMARY_FONT_FAMILY,
  },
  h3: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: LINE_HEIGHTS.tight,
    fontFamily: PRIMARY_FONT_FAMILY,
  },
  h4: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: FONT_WEIGHTS.medium,
    lineHeight: LINE_HEIGHTS.tight,
    fontFamily: PRIMARY_FONT_FAMILY,
  },
  h5: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.medium,
    lineHeight: LINE_HEIGHTS.tight,
    fontFamily: PRIMARY_FONT_FAMILY,
  },
  h6: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: LINE_HEIGHTS.tight,
    fontFamily: PRIMARY_FONT_FAMILY,
  },
};