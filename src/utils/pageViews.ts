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
  if (!counter.count) return;
  counter.count({ path, title: document.title });
  counter.counted = true;
}

/** Query parameters GoatCounter reads for a campaign's name and its source. */
const CAMPAIGN_PARAMETERS = ["utm_campaign", "campaign", "utm_source", "ref", "src", "source"];

/**
 * Keep a campaign tag on an address the viewer is about to write, until the first view has been counted.
 *
 * count.js sends `location.search` with each view and GoatCounter reads the campaign from it. The viewer rebuilds the
 * query from its own state, which would drop the tag if count.js loaded late or the tab opened in the background.
 *
 * @param url - the address or query string about to be written
 * @param currentSearch - the query string now in the address bar
 * @returns `url`, with the campaign parameters of `currentSearch` appended while no view has been counted
 */
export function keepUncountedCampaign(url: string, currentSearch: string): string {
  const counter = window.goatcounter;
  if (!import.meta.env.PROD || !counter || counter.counted) return url;
  const current = new URLSearchParams(currentSearch);
  const kept = new URLSearchParams();
  for (const name of CAMPAIGN_PARAMETERS) {
    const value = current.get(name);
    if (value !== null) kept.set(name, value);
  }
  return kept.size ? `${url}${url.includes("?") ? "&" : "?"}${kept}` : url;
}
