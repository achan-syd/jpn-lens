import type {Browser} from 'wxt/browser';
import {
  classifySelection,
  loadJapaneseRules,
  type LanguageTextRules,
} from '@/modules/decomposer';
import {saveSelectedText} from '@/modules/retrieval';
import {isTextHighlightedMessage} from '@/shared/messages';

const LENS_MENU_ITEM_ID = 'lens-it';
const LENS_MENU_ITEM_TITLE = 'Lens it';

let japaneseRulesPromise: Promise<LanguageTextRules> | undefined;

/** Load the dictionary on first use, then reuse it. */
function getJapaneseRules(): Promise<LanguageTextRules> {
  japaneseRulesPromise ??= loadJapaneseRules();
  return japaneseRulesPromise;
}

/** Save the text with its classification; text with no Japanese is ignored. */
async function saveClassifiedText(rawText: string): Promise<void> {
  const japaneseRules = await getJapaneseRules();
  if (!japaneseRules.isWrittenIn(rawText)) return;

  const kind = classifySelection(rawText, japaneseRules);
  await saveSelectedText({
    text: rawText.trim(),
    kind,
    language: japaneseRules.language,
  });
}

function handleSelectedText(rawText: string): void {
  saveClassifiedText(rawText).catch(error => {
    console.warn('jpn-lens: could not save the selection', error);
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
