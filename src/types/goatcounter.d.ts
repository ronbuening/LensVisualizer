/**
 * Ambient type declaration for the GoatCounter analytics global.
 * Created by public/goatcounter-config.js; the GoatCounter script tag in index.html adds `count`.
 */
interface GoatCounter {
  count?(opts: { path: string; title?: string; referrer?: string; event?: boolean }): void;
  path?: string | (() => string | null);
  /** Set once the app has committed a page, and with it the page's title. */
  titled?: boolean;
  /** Set when count.js asked for the path before the document had this page's title. */
  passedOver?: boolean;
  /** Set once a page view has been sent, and with it the query string that names a campaign. */
  counted?: boolean;
}

interface Window {
  goatcounter?: GoatCounter;
}
