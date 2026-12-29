/**
 * pageViews — counts page views in GoatCounter under their page's own title.
 *
 * GoatCounter keeps the first title it receives for a path, so a view must not be sent before the page has set its
 * title. count.js counts the first view itself, unless `public/goatcounter-config.js` passes over it because the
 * document was served for another page's address, such as the shell of a translated lens page.
 */

/**
 * Count a view of the page that has just been committed. Production only.
 *
 * @param path - the page's path with its language prefix, without the query string
 */
export function countPageView(path: string): void {
  const counter = window.goatcounter;
  if (!import.meta.env.PROD || !counter) return;
  const isFirstView = !counter.titled;
  counter.titled = true;
  /* count.js has counted this view, or will as it loads or the tab is first shown. */
  if (isFirstView && !counter.passedOver) return;
  counter.count?.({ path, title: document.title });
}
