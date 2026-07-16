export const colors = {
  // Primary

  /* Colors: accent */

  green: {
    // Palette
    50: '#ddffe5',
    100: '#aefdc4',
    200: '#98e5ae',
    300: '#7ac690',
    400: '#4e9966', // Primary
    500: '#3a8554',
    600: '#237141',
    700: '#055d2f',
    800: '#004822',
    900: '#033418',
    950: '#00210b',

  },
  blue: {
    50: '#f1f7ff',
    100: '#dfecfe',
    200: '#b7d7fe',
    300: '#75bcfd',
    400: '#499cde',
    500: '#1a7fbf', // Secondary
    600: '#0268a0',
    700: '#035482',
    800: '#084165',
    900: '#042f4a',
    950: '#011d31',
  },


  codes: {
    primary: '#4e9966',
    secondary: '#1A7FBF',
    info: '#3892CC',
    success: '#3A7A50',
    alert: '#E8B060',
    warning: '#D4903A',
    danger: '#C0392B',
  },

  // Neutral (light surface tones)
  neutral: {
    50: '#F2F5F0',
    100: '#EAF7EE',
    200: '#D6F0DE',
    300: '#B8E4C2',
  },

  // Red / Danger
  red: {
    50: '#FDE8E6',
    100: '#F9C9C3',
    400: '#C0392B',
    500: '#922B21',
    600: '#7C241C',
  },
} as const;

export type Colors = typeof colors;
