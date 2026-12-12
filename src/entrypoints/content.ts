import {sendTextHighlighted} from '@/utils/messaging';

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    document.addEventListener('mouseup', () => {
      const selectedText = window.getSelection()?.toString().trim();
      if (!selectedText) return;

      sendTextHighlighted(selectedText).catch(error => {
        console.warn('jpn-lens: could not send the selection', error);
      });
    });
  },
});
