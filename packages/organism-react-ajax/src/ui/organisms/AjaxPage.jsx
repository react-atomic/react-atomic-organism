import React, {
  isValidElement,
  useEffect,
  useRef,
  useMemo,
  Suspense,
} from "react";
import build from "reshow-build";
import { win as getWin } from "win-doc";

import { ajaxDispatch } from "../../stores/ajaxStore";

/**
 * @typedef {import("reshow-build").Component} Component
 */

/**
 * Props for {@link AjaxPage}.
 *
 * @typedef {object} AjaxPageProps
 * @property {Window} [win] Window to read WebSocket from (for tests).
 * @property {boolean} [ajax] Enable ajax behaviour in the store (default true).
 * @property {string} [baseUrl] Prefix for all `path`-based requests.
 * @property {string} [staticVersion] Static cache-busting value used with disableCacheBusting.
 * @property {function} [callback] Default store callback (json, text, response).
 * @property {Record<string, Component>} themes Theme registry keyed by theme name.
 * @property {string} [themePath] Active theme name.
 * @property {React.ReactNode} [fallback] Suspense fallback (default "div").
 * @property {string} [webSocketUrl] Initialize a websocket connection.
 * @property {Record<string, any>} [themeProps] Props passed through to the built theme.
 * @property {string|number} [themeKey] Remount key for the theme (e.g. /item/1 -> /item/2).
 */

/**
 * Top-level ajax page: syncs store-wide settings, optionally opens the
 * websocket, and renders `themes[themePath]` inside a Suspense boundary.
 *
 * @param {AjaxPageProps} props
 * @returns {React.JSX.Element|null}
 */
const AjaxPage = (props) => {
  const {
    win = getWin(),
    ajax = true,
    baseUrl,
    staticVersion,
    callback,
    themes = {},
    themePath,
    fallback,
    webSocketUrl,
    themeProps,
    themeKey,
  } = props;

  const lastThemePath = useRef(undefined);

  useEffect(() => {
    ajaxDispatch({ ajax, baseUrl, staticVersion, callback });
  }, [ajax, baseUrl, staticVersion, callback]);

  useEffect(() => {
    if (win.WebSocket && webSocketUrl) {
      ajaxDispatch("ws/init", {
        url: webSocketUrl,
      });
    }
  }, [webSocketUrl]);

  return useMemo(() => {
    let thisThemePath = themePath;
    if (null == themes[thisThemePath]) {
      thisThemePath = lastThemePath.current;
      if (null == themes[thisThemePath]) {
        console.error("Not find a theme for name: [" + themePath + "]", themes);
        return null;
      }
    } else {
      lastThemePath.current = thisThemePath;
    }
    const myTheme = themes[thisThemePath];
    // Optional pass-through: apps whose pages take props (instead of reading a
    // page store) hand them in via themeProps; themeKey remounts the page when
    // the same theme shows different data (e.g. /item/1 -> /item/2).
    const pageProps =
      null != themeKey ? { ...(themeProps || {}), key: themeKey } : themeProps;
    const builded = build(myTheme)(pageProps);
    if (!isValidElement(builded)) {
      console.error("Not find a valid element for name: [" + themePath + "]", {
        "Theme List": themes,
        "Theme Path": thisThemePath,
        "Element before build:": myTheme,
        "Element builded:": builded,
      });
      return null;
    } else {
      const fallbackEl = fallback || "div";
      return <Suspense fallback={build(fallbackEl)()}>{builded}</Suspense>;
    }
  }, [themePath, themeProps, themeKey]);
};

export default AjaxPage;
