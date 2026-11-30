import type { TextHighlightedMessage } from '@/shared/messages';

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    document.addEventListener('mouseup', () => {
      const selectedText = window.getSelection()?.toString().trim();
      if (!selectedText) return;

      const message: TextHighlightedMessage = {
        type: 'text-highlighted',
        text: selectedText,
      };
      browser.runtime.sendMessage(message).catch((error) => {
        console.warn('jpn-lens: could not send the selection', error);
      });
    });
  },
});
