// Tessera's CSS, once and in this order: layer order, tokens, base, components.
import '@brunogutierre/tessera-styles/layers.css';
import '@brunogutierre/tessera-tokens/css/tokens.css';
import '@brunogutierre/tessera-styles/base.css';
import '@brunogutierre/tessera-styles/components.css';
import './landing.css';

const KEY = 'showcase.mode';
const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('#mode-toggle');

/** The inline script in index.html already applied the saved mode; keep the button in sync. */
function render() {
  toggle?.setAttribute('aria-pressed', String(root.dataset.tesMode === 'dark'));
}

toggle?.addEventListener('click', () => {
  const mode = root.dataset.tesMode === 'dark' ? 'light' : 'dark';
  root.dataset.tesMode = mode;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
  render();
});

render();
