import {listenForTextHighlighted} from '@/utils/messaging';
import {createLensMenuItem, handleMenuItemClick} from './contextMenus';
import {openPanelOnIconClick} from './launchExtension';
import {handleSelectedText} from './selectionHandler';

export default defineBackground(() => {
  openPanelOnIconClick();
  browser.runtime.onInstalled.addListener(createLensMenuItem);
  browser.contextMenus.onClicked.addListener(handleMenuItemClick);
  listenForTextHighlighted(handleSelectedText);
});
