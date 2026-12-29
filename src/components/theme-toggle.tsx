'use client';

import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { IconButton } from '@mui/material';
import { useSyncExternalStore } from 'react';

declare global {
  interface Window {
    toggleTheme?: () => void;
  }
}

// Calls back whenever public/theme-init.js changes <html data-theme>.
function watchTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    watchTheme,
    () => document.documentElement.dataset.theme === 'dark',
    () => false
  );
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <IconButton
      aria-label={label}
      title={label}
      color="inherit"
      onClick={() => window.toggleTheme?.()}
      sx={{ width: 44, height: 44 }}
    >
      {/* Both icons are in the page; CSS shows the right one before React runs. */}
      <DarkModeOutlinedIcon aria-hidden sx={(theme) => theme.applyStyles('dark', { display: 'none' })} />
      <LightModeOutlinedIcon
        aria-hidden
        sx={(theme) => ({ display: 'none', ...theme.applyStyles('dark', { display: 'block' }) })}
      />
    </IconButton>
  );
}
