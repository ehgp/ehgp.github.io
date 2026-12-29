'use client';

import { CssBaseline, ThemeProvider } from '@mui/material';
import { ReactNode, useMemo } from 'react';
import theme from '@/theme/mui-theme';

export default function AppThemeProvider({ children }: { children: ReactNode }) {
  const memoizedTheme = useMemo(() => theme, []);

  return (
    // theme-init.js owns data-theme and the saved choice, so MUI writes neither.
    <ThemeProvider theme={memoizedTheme} storageManager={null} colorSchemeNode={null}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
