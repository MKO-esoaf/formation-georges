// src/utils/colors.js
import { createGlobalStyle } from 'styled-components';
import { PRIMARY_FONT_FAMILY, SECONDARY_FONT_FAMILY, FONT_SIZES, LINE_HEIGHTS, FONT_WEIGHTS } from './typography'; // Import updated typography constants, including FONT_WEIGHTS

//
// 1. Core Color Palette
//
export const BASE_COLORS = {
  white: '#FFFFFF',
  black: '#000000',
};

// Neutrals: More extensive, with clear steps for various shades of grey
export const NEUTRAL = {
  50:  '#FDFEFE', // Almost white for subtle backgrounds
  100: '#F5F7FA', // Lightest background
  200: '#E9EEF4', // Soft grey for borders, subtle dividers
  300: '#DDE4EB', // Medium-light grey for inactive states, borders
  400: '#C7D0DA', // Mid-grey for text that needs to recede slightly
  500: '#A9B4C0', // Standard grey for placeholder text, icons
  600: '#8A97A8', // Darker grey for secondary text
  700: '#697787', // Primary grey for main text
  800: '#4B5767', // Dark grey for headings, strong text
  900: '#2C3540', // Deepest grey for very dark backgrounds, bold text
};

// Accents: More diverse and vibrant, with specific uses
export const ACCENTS = {
  primary: {
    DEFAULT: '#007BFF', // A strong, reliable blue
    light: '#66B0FF',   // Lighter shade for hover/active
    dark: '#0056B3',    // Darker shade for contrast
  },
  secondary: {
    DEFAULT: '#6C757D', // A versatile grey-blue
    light: '#9DA6AD',
    dark: '#5A6268',
  },
  success: {
    DEFAULT: '#28A745', // Green for success messages, positive actions
    light: '#6EEB8D',
    dark: '#1E7E34',
  },
  danger: {
    DEFAULT: '#DC3545', // Red for errors, destructive actions
    light: '#FF7F8C',
    dark: '#B02A37',
  },
  warning: {
    DEFAULT: '#FFC107', // Yellow for warnings, cautions
    light: '#FFDA6B',
    dark: '#D39E00',
  },
  info: {
    DEFAULT: '#17A2B8', // Cyan for informational messages
    light: '#5BC8DE',
    dark: '#117A8B',
  },
  // Adding more specific, vibrant colors
  purple: {
    DEFAULT: '#6F42C1',
    light: '#A287E6',
    dark: '#5A379C',
  },
  orange: {
    DEFAULT: '#FD7E14',
    light: '#FFAC67',
    dark: '#D46911',
  },
};

//
// 2. Semantic Colors (Derived from Palette)
//
export const SEMANTIC_COLORS = {
  text: {
    primary: NEUTRAL[800],
    secondary: NEUTRAL[600],
    disabled: NEUTRAL[400],
    inverted: BASE_COLORS.white, // Text on dark backgrounds
    link: ACCENTS.primary.DEFAULT,
    linkHover: ACCENTS.primary.dark,
  },
  background: {
    page: NEUTRAL[50],
    card: BASE_COLORS.white,
    light: NEUTRAL[100],
    dark: NEUTRAL[900],
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  border: {
    light: NEUTRAL[200],
    medium: NEUTRAL[300],
    dark: NEUTRAL[500],
    focus: ACCENTS.primary.DEFAULT,
  },
  button: {
    primary: {
      bg: ACCENTS.primary.DEFAULT,
      text: BASE_COLORS.white,
      hoverBg: ACCENTS.primary.dark,
    },
    secondary: {
      bg: ACCENTS.secondary.DEFAULT,
      text: BASE_COLORS.white,
      hoverBg: ACCENTS.secondary.dark,
    },
    warning: {
      bg: ACCENTS.warning.DEFAULT,
      text: NEUTRAL[900], // Dark text on yellow for contrast
      hoverBg: ACCENTS.warning.dark,
    },
    danger: {
      bg: ACCENTS.danger.DEFAULT,
      text: BASE_COLORS.white,
      hoverBg: ACCENTS.danger.dark,
    },
  },
  // Add other semantic categories as needed (e.g., icons, alerts)
};

//
// 3. Themes (Light and Dark)
//
export const LIGHT_THEME = {
  background: SEMANTIC_COLORS.background.page,
  cardBackground: SEMANTIC_COLORS.background.card,
  textPrimary: SEMANTIC_COLORS.text.primary,
  textSecondary: SEMANTIC_COLORS.text.secondary,
  border: SEMANTIC_COLORS.border.light,
  accent: ACCENTS.primary.DEFAULT,
  buttonPrimaryBg: SEMANTIC_COLORS.button.primary.bg,
  buttonPrimaryText: SEMANTIC_COLORS.button.primary.text,
  buttonWarningBg: SEMANTIC_COLORS.button.warning.bg,
  buttonWarningText: SEMANTIC_COLORS.button.warning.text,
  // Typographie intégrée pour GlobalStyle (using updated typography constants)
  fontFamily: PRIMARY_FONT_FAMILY,
  fontSize: FONT_SIZES.base,
  lineHeight: LINE_HEIGHTS.normal,
};

export const DARK_THEME = {
  background: SEMANTIC_COLORS.background.dark,
  cardBackground: NEUTRAL[800], // Slightly lighter than page background for cards
  textPrimary: NEUTRAL[100], // Lightest neutral for primary text
  textSecondary: NEUTRAL[300], // Lighter neutral for secondary text
  border: NEUTRAL[700],
  accent: ACCENTS.primary.light, // A lighter accent for better visibility on dark
  buttonPrimaryBg: ACCENTS.primary.dark,
  buttonPrimaryText: BASE_COLORS.white,
  buttonWarningBg: ACCENTS.warning.dark, // Darker warning for dark theme
  buttonWarningText: NEUTRAL[900],
  fontFamily: PRIMARY_FONT_FAMILY,
  fontSize: FONT_SIZES.base,
  lineHeight: LINE_HEIGHTS.normal,
};

export function getTheme(darkMode = false) {
  return darkMode ? DARK_THEME : LIGHT_THEME;
}

//
// 4. GlobalStyle (Updated with new theme variables)
//

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
}

/* Global Styles */
html, body {
    height: 100%; /* Assure que le body prend toute la hauteur de la fenêtre */
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    font-family: 'Segoe UI', Arial, sans-serif; /* Police plus moderne */
    background-color: #f4f7f6; /* Fond légèrement plus doux */
    color: #333; /* Couleur de texte par défaut */
}

body {
    min-height: 100vh; /* Assure que la page s'étend sur toute la hauteur */
    display: flex;
    flex-direction: column;
}
#root {
    width: 100%; /* Assure que l'élément avec l'id 'root' prend toute la hauteur */
    display: flex;
    flex-direction: column;
    justify-content: space-between; /* Assure que le contenu est réparti de manière fluide */
    flex-grow: 1; /* Permet à root de prendre l'espace disponible */
}

.container {
    flex-grow: 1; /* Permet au contenu de s'étendre et remplir l'espace restant */
    padding: 20px;
    max-width: 1200px; /* Ajoute une largeur maximale pour centrer le contenu */
    margin: 0 auto; /* Centre le conteneur */
}

h1, h2 {
    color: #d55f04; /* Couleur primaire */
    margin-bottom: 1.2rem; /* Ajoute un espace sous le titre */
    font-weight: 600; /* Rend les titres un peu plus audacieux */
}

/* Sidebar Filters */
.filters {
    background-color: #fff;
    padding: 20px; /* Léger ajustement du padding */
    border-radius: 10px; /* Arrondi plus prononcé */
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08); /* Ombre plus douce et plus présente */
    border: 1px solid #eee; /* Légère bordure pour un aspect plus défini */
}

.filters-title {
    font-size: 1.6rem; /* Taille de titre légèrement plus grande */
    margin-bottom: 20px; /* Plus d'espace sous le titre des filtres */
    color: #333;
    font-weight: 700;
}

.filter-group {
    margin-bottom: 18px; /* Espacement cohérent entre les groupes de filtres */
}

.filter-label {
    font-size: 0.95rem; /* Taille de police légèrement plus grande */
    color: #555;
    margin-bottom: 8px; /* Espace entre le label et l'input/select */
    display: block; /* Assure que le label prend toute la largeur */
    font-weight: 600; /* Rend le label un peu plus audacieux */
}

/* -------------------------------------------------------- */
/* --- Styles Spécifiques pour les Champs de Saisie et Sélecteurs --- */
/* -------------------------------------------------------- */
.filter-select,
.filter-input,
input[type="text"],
input[type="email"],
input[type="password"],
input[type="number"],
select,
textarea { /* Applique à tous les types d'inputs courants, select et textarea */
    width: 100%;
    padding: 12px 15px; /* Padding plus généreux pour une meilleure ergonomie */
    margin-top: 5px;
    border: 1px solid #dcdcdc; /* Bordure plus douce */
    border-radius: 8px; /* Arrondi plus marqué */
    font-size: 1rem; /* Taille de police standard */
    color: #333;
    background-color: #fff; /* Fond blanc */
    transition: border-color 0.3s ease, box-shadow 0.3s ease; /* Transitions douces */
    -webkit-appearance: none; /* Supprime le style par défaut des navigateurs pour les selects */
    -moz-appearance: none;
    appearance: none;
    box-sizing: border-box; /* S'assure que padding et border sont inclus dans la largeur */
}

.filter-select:focus,
.filter-input:focus,
input[type="text"]:focus,
input[type="email"]:focus,
input[type="password"]:focus,
input[type="number"]:focus,
select:focus,
textarea:focus {
    outline: none; /* Supprime l'outline par défaut du navigateur */
    border-color: #d55f04; /* Bordure orange primaire au focus */
    box-shadow: 0 0 0 3px rgba(213, 95, 4, 0.2); /* Ombre douce au focus */
}

/* Styles spécifiques pour les sélecteurs (avec une flèche personnalisée si désiré) */
.filter-select {
    background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M287%2C197.915L146.2%2C57.115L5.4%2C197.915c-7.5%2C7.5-19.6%2C7.5-27.1%2C0c-7.5-7.5-7.5-19.6%2C0-27.1l137.5-137.5c7.5-7.5%2C19.6-7.5%2C27.1%2C0l137.5%2C137.5c7.5%2C7.5%2C7.5%2C19.6%2C0%2C27.1C306.6%2C205.415%2C294.5%2C205.415%2C287%2C197.915z%22%2F%3E%3C%2Fsvg%3E');
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 10px; /* Taille de la flèche */
    padding-right: 35px; /* Pour laisser de la place à la flèche */
}

/* -------------------------------------------------------- */

/* Button Styles */
.btn {
    padding: 12px 18px; /* Ajuste le padding des boutons */
    border-radius: 8px; /* Arrondi des bords des boutons */
    cursor: pointer;
    font-size: 1rem; /* Taille de police cohérente */
    font-weight: 600; /* Rend le texte des boutons plus audacieux */
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.1s ease;
}

/* Adjust Button Styles */
.btn-outline-secondary {
    background-color: transparent;
    border: 1px solid #ccc;
    color: #555;
}
.btn-outline-secondary:hover {
    background-color: #f0f0f0;
    border-color: #bbb;
    color: #333;
}

.btn-success {
    background-color: #28a745; /* Vert plus standard pour le succès */
    color: white;
    border: none;
}
.btn-success:hover {
    background-color: #218838;
}

.btn-primary {
    background-color: #007bff;
    color: white;
    border: none;
}
.btn-primary:hover {
    background-color: #0069d9;
}

.btn-warning {
    background-color: #ffc107;
    color: #333; /* Texte plus sombre pour la lisibilité sur le jaune */
    border: none;
}
.btn-warning:hover {
    background-color: #e0a800;
}

.btn-danger {
    background-color: #dc3545;
    color: white;
    border: none;
}
.btn-danger:hover {
    background-color: #c82333;
}

/* Table Styles */
.table-container {
    background-color: #fff;
    border-radius: 10px; /* Arrondi plus prononcé */
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
    padding: 1.5rem; /* Ajout de padding pour espacer le contenu de la table */
    border: 1px solid #eee;
}

.table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 0; /* Supprime la marge par défaut des tables */
}

.table th, .table td {
    padding: 12px 15px; /* Padding plus généreux pour les cellules */
    text-align: center;
    border-bottom: 1px solid #e9ecef; /* Bordure de tableau plus claire */
    color: #333;
}

.table-header {
    background-color: #f8f9fa;
    text-transform: uppercase;
    color: #555;
    font-weight: 700; /* Texte de l'en-tête plus audacieux */
    font-size: 0.9rem;
}

.text-center {
    text-align: center;
}

.d-flex {
    display: flex;
    gap: 10px; /* Espacement flexible */
}

.gap-2 {
    gap: 10px; /* Déjà défini ci-dessus avec d-flex */
}

#bouton {
    width: 100%;
    padding: 0.9rem; /* Augmente légèrement le padding */
    font-size: 1.2rem; /* Taille de police plus grande pour le bouton principal */
    font-weight: 700; /* Très audacieux */
    background: #d55f04; /* Couleur primaire */
    color: #fff;
    border: none;
    border-radius: 8px; /* Arrondi plus doux */
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.1s ease;
}
#bouton:hover {
    background: #b84b00; /* Teinte plus foncée au survol */
    transform: translateY(-2px); /* Léger effet de soulèvement */
}
#bouton:active {
    transform: translateY(0); /* Retourne à la position normale au clic */
}


.homme {
    margin-top: 25px; /* Augmente légèrement la marge */
}

/* Adjusting Layout for Proper Alignment */
.row.mb-4 {
    margin-bottom: 25px; /* Espacement plus grand pour les lignes */
}

.col-lg-3.mb-4, .col-lg-8.mb-4 {
    padding-right: 15px;
    padding-left: 15px;
}

/* Responsive Styles */
@media (max-width: 992px) { /* Tablette et petits écrans de bureau */
    .container {
        padding: 15px;
    }
    .filters {
        padding: 15px;
    }
    .table-container {
        padding: 1rem;
    }
    .btn {
        padding: 10px 15px;
        font-size: 0.95rem;
    }
    #bouton {
        padding: 0.8rem;
        font-size: 1.1rem;
    }
}

@media (max-width: 768px) { /* Petits écrans et mobile */
    .container {
        padding: 10px; /* Réduit encore le padding */
    }

    .filters {
        padding: 10px; /* Moins de padding pour un meilleur ajustement */
        margin-bottom: 20px; /* Ajoute de l'espace si les filtres sont au-dessus */
    }

    .filter-group {
        margin-bottom: 15px; /* Ajuste l'espacement */
    }

    .filter-select, .filter-input,
    input[type="text"], input[type="email"], input[type="password"],
    select, textarea {
        padding: 10px 12px; /* Réduit le padding des inputs */
        font-size: 0.95rem; /* Légèrement plus petit */
    }

    .table-container {
        padding: 0.75rem; /* Réduit l'espace autour de la table */
        overflow-x: auto; /* Permet le défilement horizontal pour les tables */
    }
    .table {
        min-width: 600px; /* Assure une largeur minimale pour éviter le compactage */
    }

    .table th, .table td {
        padding: 8px 10px; /* Réduit le padding pour les cellules de tableau */
        font-size: 0.9rem;
    }

    .btn {
        font-size: 0.85rem; /* Réduit la taille des boutons pour les petits écrans */
        padding: 8px 12px;
    }
    .d-flex {
        flex-wrap: wrap; /* Les éléments flex s'enroulent sur plusieurs lignes */
        gap: 8px; /* Réduit le gap */
    }
    #bouton {
        padding: 0.7rem;
        font-size: 1rem;
    }
}

@media (max-width: 576px) { /* Très petits écrans */
    .filters-title {
        font-size: 1.4rem;
    }
    .filter-label {
        font-size: 0.9rem;
    }
}
`;