// src/components/Footer.jsx
import React from 'react';
import {
  PRIMARY_FONT_FAMILY,
  FONT_SIZES,
  FONT_WEIGHTS,
} from '../utils/typography';
import {
  SEMANTIC_COLORS,
  NEUTRAL,
} from '../utils/colors';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer
      className="py-4 text-center shadow-lg"
      style={{
        backgroundColor: SEMANTIC_COLORS.background.dark,
        color: NEUTRAL[400], // Lighter grey for footer text
        fontFamily: PRIMARY_FONT_FAMILY,
        fontSize: FONT_SIZES.sm,
        fontWeight: FONT_WEIGHTS.regular,
        marginTop: 'auto', // Pushes footer to the bottom
      }}
    >
      <div className="container">
        <p className="mb-0">
          &copy; {currentYear}essoaf Parc Auto. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}