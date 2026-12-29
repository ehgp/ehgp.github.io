'use client';

import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  // Types the CSS variable props (colorSchemeNode) on ThemeProvider.
  interface CssThemeVariables {
    enabled: true;
  }
}

// Both palettes are recorded in DESIGN.md. public/theme-init.js picks one by
// setting data-theme on <html> before the first paint.
const dark = {
  primary: {
    main: '#d390d3',
    contrastText: '#ffffff'
  },
  secondary: {
    main: '#8ce6ff',
    contrastText: '#0a0a0a'
  },
  background: {
    default: '#000000',
    paper: '#0a0a0a'
  },
  text: {
    primary: '#f5f5f5',
    secondary: '#bdbdbd'
  },
  divider: '#333333'
};

const light = {
  primary: {
    main: '#8a3d8a',
    contrastText: '#ffffff'
  },
  secondary: {
    main: '#08617b',
    contrastText: '#ffffff'
  },
  background: {
    default: '#faf7fa',
    paper: '#ffffff'
  },
  text: {
    primary: '#17131a',
    secondary: '#55505a'
  },
  divider: '#d9d0dc'
};

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-theme' },
  colorSchemes: {
    light: { palette: light },
    dark: { palette: dark }
  },
  typography: {
    fontFamily: 'var(--font-inter), Inter, system-ui, -apple-system, BlinkMacSystemFont, \'Segoe UI\'',
    h1: {
      fontFamily: 'var(--font-roboto-mono), Roboto Mono, monospace',
      textTransform: 'uppercase'
    },
    h2: {
      fontFamily: 'var(--font-roboto-mono), Roboto Mono, monospace',
      textTransform: 'uppercase'
    },
    h3: {
      fontFamily: 'var(--font-roboto-mono), Roboto Mono, monospace',
      textTransform: 'uppercase'
    }
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--mui-palette-background-paper)',
          backgroundImage: 'none',
          border: '1px solid var(--mui-palette-divider)',
          borderRadius: 16,
          padding: '1.5rem',
          boxShadow: '-40px -22px 0 0 var(--paper-shadow)'
        }
      }
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: 'uppercase'
        }
      }
    }
  }
});

export default theme;
