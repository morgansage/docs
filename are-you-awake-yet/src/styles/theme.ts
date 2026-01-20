// src/styles/theme.ts

export const colors = {
  background: '#000',
  surface: '#111',
  border: '#222',
  borderLight: '#333',

  textPrimary: '#FFF',
  textSecondary: '#888',
  textMuted: '#666',
  textDisabled: '#555',
  textSubtle: '#333',

  accent: '#FFF',
  accentMuted: '#666',
};

export const typography = {
  question: {
    fontSize: 28,
    fontWeight: '400' as const,
    lineHeight: 40,
  },
  questionSmall: {
    fontSize: 22,
    lineHeight: 32,
  },
  label: {
    fontSize: 16,
  },
  labelSmall: {
    fontSize: 14,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  hint: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
  },
};

export const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 30,
  xxl: 40,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  full: 9999,
};
