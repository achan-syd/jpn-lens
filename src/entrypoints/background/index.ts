import {listenForTextHighlighted} from '@/utils/messaging';
import {createLensMenuItem, handleMenuItemClick} from './contextMenus';
import {handleSelectedText} from './selectionHandler';

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(createLensMenuItem);
  browser.contextMenus.onClicked.addListener(handleMenuItemClick);
  listenForTextHighlighted(handleSelectedText);
});
