import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '@/assets/theme.css';
import {loadDictionary} from '@/services/dictionary-search';
import App from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

// Start loading JMdict at boot.
loadDictionary().catch(warnLoadFailed);

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

function warnLoadFailed(error: unknown): void {
  console.warn('jpn-lens: could not load JMdict', error);
}
