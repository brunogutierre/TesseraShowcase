// Tessera's CSS, once and in this order: layer order, tokens, base, components.
import '@brunogutierre/tessera-styles/layers.css';
import '@brunogutierre/tessera-tokens/css/tokens.css';
import '@brunogutierre/tessera-styles/base.css';
import '@brunogutierre/tessera-styles/components.css';
import './styles.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app';
import { applyPreferences, loadPreferences } from './preferences';

// Before the first render, so a saved dark mode never flashes light.
applyPreferences(loadPreferences());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
