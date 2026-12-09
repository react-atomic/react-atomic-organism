// @ts-check

import { win as getWin } from "win-doc";
import ajaxStore, { ajaxDispatch } from "../stores/ajaxStore";
import isPlainClick from "./isPlainClick";

/**
 * Minimal browser-history wiring for apps that do not use reshow-url:
 *  - ajaxGet with `updateUrl` pushes the new URL (ajaxStore.urlDispatch);
 *  - Back/Forward (popstate) dispatches "urlChange", which re-runs ajaxGet for
 *    the restored URL through the store's onUrlChange.
 * Returns an unregister function. reshow-url users do not need this.
 *
 * @param {Window} [oWin]
 * @returns {() => void}
 */
export const registerHistory = (oWin = getWin()) => {
  const history = oWin && oWin.history;
  if (!history || !history.pushState || !oWin.addEventListener) {
    return () => {};
  }
  const prevDispatch = ajaxStore.urlDispatch;
  /** @param {any} action */
  const urlDispatch = (action) => {
    const url = action && action.url;
    if (url && url !== oWin.location.href) {
      try {
        history.pushState({}, "", url);
      } catch (e) {
        // pushState throws on a foreign-origin URL (SecurityError) or when the
        // history quota is full. The ajax navigation itself still proceeds;
        // only the history entry is lost.
        console.warn("registerHistory: pushState failed.", url, e);
      }
    }
  };
  ajaxStore.urlDispatch = urlDispatch;
  const onPopState = () => ajaxDispatch("urlChange");
  oWin.addEventListener("popstate", onPopState);
  return () => {
    oWin.removeEventListener("popstate", onPopState);
    if (ajaxStore.urlDispatch === urlDispatch) {
      ajaxStore.urlDispatch = prevDispatch;
    }
  };
};

/**
 * @typedef {object} InterceptLinksOptions
 * @property {Window} [win]
 * @property {(url: URL, anchor: HTMLAnchorElement) => boolean} [match]
 *   Return false to leave a link to the browser (e.g. routes the app cannot
 *   render client-side). Defaults to every same-origin link.
 * @property {Record<string, any>} [params] Extra ajaxGet params (callback, scrollBack, ...).
 */

/**
 * Route plain clicks on ordinary same-origin `<a href>` links through ajaxGet
 * (with `updateUrl`), so an app gets client-side navigation without replacing
 * every anchor with AjaxLink. Skipped: modified/middle clicks, target/download
 * links, other origins, same-page hash links, `data-no-ajax` links, and links
 * `match` rejects. Returns an unregister function.
 *
 * @param {InterceptLinksOptions} [options]
 * @returns {() => void}
 */
export const interceptLinks = (options = {}) => {
  const oWin = options.win || getWin();
  const doc = oWin && oWin.document;
  if (!doc || !doc.addEventListener) {
    return () => {};
  }
  /** @param {MouseEvent} e */
  const onClick = (e) => {
    const start = /** @type any */ (e.target);
    const anchor = start && start.closest ? start.closest("a[href]") : null;
    if (!anchor || !isPlainClick(e, anchor)) return;
    if (anchor.hasAttribute("data-no-ajax")) return;
    let url;
    try {
      url = new URL(anchor.href, oWin.location.href);
    } catch (err) {
      return;
    }
    const loc = oWin.location;
    if (url.origin !== loc.origin) return;
    if (url.hash && url.pathname === loc.pathname && url.search === loc.search) {
      return;
    }
    if (options.match && !options.match(url, anchor)) return;
    e.preventDefault();
    ajaxDispatch("ajaxGet", {
      ...(options.params || {}),
      url: url.href,
      updateUrl: true,
    });
  };
  doc.addEventListener("click", onClick);
  return () => doc.removeEventListener("click", onClick);
};
