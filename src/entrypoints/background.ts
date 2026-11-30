import { saveSelectedText } from '@/modules/retrieval';
import { isTextHighlightedMessage } from '@/shared/messages';

const LENS_MENU_ITEM_ID = 'lens-it';

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(() => {
    browser.contextMenus.create({
      id: LENS_MENU_ITEM_ID,
      title: 'Lens it',
      contexts: ['selection'],
    });
  });

  browser.runtime.onMessage.addListener((message: unknown) => {
    if (isTextHighlightedMessage(message)) {
      void saveSelectedText(message.text);
    }
  });

  browser.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== LENS_MENU_ITEM_ID || tab?.id === undefined) return;
    void browser.sidePanel.open({ tabId: tab.id });
    void saveSelectedText(info.selectionText ?? '');
  });
});
