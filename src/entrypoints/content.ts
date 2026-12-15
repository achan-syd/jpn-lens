import {sendTextHighlighted} from '@/utils/messaging';

/** Sites that draw text on a canvas: a highlight can't be read there, a copy can. */
const CANVAS_TEXT_ORIGINS = [
  'https://docs.google.com', // Google Docs, Slides and Sheets
];

export default defineContentScript({
  matches: ['<all_urls>'],
  // Google's editors handle copy inside a hidden about:blank iframe
  allFrames: true,
  matchAboutBlank: true,
  matchOriginAsFallback: true,
  main() {
    watchHighlights(send);
    // HOTFIX: user has to copy the text, a more user friendly solution is to be decided
    // origin is inherited by about:blank frames, unlike location.hostname
    if (CANVAS_TEXT_ORIGINS.includes(origin)) watchCopies(send);
  },
});

/** Pass on the text the user highlights. */
function watchHighlights(onText: (text: string) => void): void {
  document.addEventListener('mouseup', () => {
    onText(window.getSelection()?.toString() ?? '');
  });
}

/** HOTFIX: pass on the text the user copies, a more user friendly solution is to be decided. */
function watchCopies(onText: (text: string) => void): void {
  document.addEventListener('copy', event => {
    onText(event.clipboardData?.getData('text/plain') ?? '');
  });
}

/** Send non-empty text to the background worker. */
function send(text: string): void {
  const trimmedText = text.trim();
  if (!trimmedText) return;

  sendTextHighlighted(trimmedText).catch(error => {
    console.warn('jpn-lens: could not send the text', error);
  });
}
