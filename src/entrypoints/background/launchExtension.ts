export function openPanelOnIconClick(): void {
  browser.sidePanel
    .setPanelBehavior({openPanelOnActionClick: true})
    .catch((error: unknown) => {
      console.warn('jpn-lens: could not set the icon to open the panel', error);
    });
}
