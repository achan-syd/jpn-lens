const MENU_ID = 'lens-it';

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(() => {
    browser.contextMenus.create({
      id: MENU_ID,
      title: 'Lens it',
      contexts: ['selection'],
    });
  });
});
