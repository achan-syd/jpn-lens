import type {Browser} from 'wxt/browser';
import {classifySelection, JapaneseTextRules} from '@/modules/decomposer';
import {saveSelectedText} from '@/modules/retrieval';
import {isTextHighlightedMessage} from '@/shared/messages';

const LENS_MENU_ITEM_ID = 'lens-it';
const LENS_MENU_ITEM_TITLE = 'Lens it';

const japaneseRules = new JapaneseTextRules();

/** Classify the text and save it; text with no Japanese is ignored. */
function handleSelectedText(rawText: string): void {
  if (!japaneseRules.isWrittenIn(rawText)) return;

  const kind = classifySelection(rawText, japaneseRules);
  void saveSelectedText({
    text: rawText.trim(),
    kind,
    language: japaneseRules.language,
  });
}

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
  handleSelectedText(clickInfo.selectionText ?? '');
}

function handleRuntimeMessage(message: unknown): void {
  if (isTextHighlightedMessage(message)) {
    handleSelectedText(message.text);
  }
}

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(createLensMenuItem);
  browser.runtime.onMessage.addListener(handleRuntimeMessage);
  browser.contextMenus.onClicked.addListener(handleMenuItemClick);
});
