// Tessera's CSS, once and in this order: layer order, tokens, base, components.
import '@brunogutierre/tessera-styles/layers.css';
import '@brunogutierre/tessera-tokens/css/tokens.css';
import '@brunogutierre/tessera-styles/base.css';
import '@brunogutierre/tessera-styles/components.css';
import './styles.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TesseraProvider, ToastStack } from '@brunogutierre/tessera-react';
import { App } from './app';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TesseraProvider>
      <App />
      <ToastStack />
    </TesseraProvider>
  </StrictMode>,
);
