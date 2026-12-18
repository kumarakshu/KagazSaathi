import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyThemeClass, getInitialTheme } from './hooks/useTheme';
import './index.css';

// Apply saved or system theme synchronously before React mounts to prevent flicker.
applyThemeClass(getInitialTheme());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
