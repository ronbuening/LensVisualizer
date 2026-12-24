/* count.js asks for the path of the first view as it loads. The path leaves out the query string, which holds slider
 * and comparison state. A document served for another page's address has no title of its own until the app sets one,
 * so its view is passed over here and counted by src/utils/pageViews.ts. */
globalThis.goatcounter = {
  path: function () {
    const { document, goatcounter, location, URL } = globalThis;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (goatcounter.titled || (canonical && new URL(canonical.href).pathname === location.pathname)) {
      return location.pathname;
    }
    goatcounter.passedOver = true;
    return null;
  },
};
