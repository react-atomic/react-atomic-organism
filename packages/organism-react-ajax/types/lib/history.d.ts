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
export declare const registerHistory: (oWin?: Window) => () => void;
export type InterceptLinksOptions = {
    win?: Window;
    /**
     * Return false to leave a link to the browser (e.g. routes the app cannot
     * render client-side). Defaults to every same-origin link.
     */
    match?: (url: URL, anchor: HTMLAnchorElement) => boolean;
    /**
     * Extra ajaxGet params (callback, scrollBack, ...).
     */
    params?: Record<string, any>;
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
export declare const interceptLinks: (options?: InterceptLinksOptions) => () => void;
