import type {Browser} from 'wxt/browser';
import {saveSelectedText} from '@/modules/retrieval';

const LENS_MENU_ITEM_ID = 'lens-it';
const LENS_MENU_ITEM_TITLE = 'Lens it';

function createLensMenuItem(): void {
  browser.contextMenus.create({
    id: LENS_MENU_ITEM_ID,
    title: LENS_MENU_ITEM_TITLE,
    contexts: ['selection'],
  });
}

function handleMenuItemClick(
  clickInfo: Browser.contextMenus.OnClickData,
  tab: Browser.tabs.Tab | undefined,
): void {
  const isLensItem = clickInfo.menuItemId === LENS_MENU_ITEM_ID;
  const tabId = tab?.id;
  if (!isLensItem || tabId === undefined) return;

  // Chrome only opens the side panel during a user action, so open it first.
  void browser.sidePanel.open({tabId});
  void saveSelectedText(clickInfo.selectionText ?? '');
}

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(createLensMenuItem);
  browser.contextMenus.onClicked.addListener(handleMenuItemClick);
});
