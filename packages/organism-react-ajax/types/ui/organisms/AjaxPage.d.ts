import React from "react";
export type Component = import("reshow-build").Component;
export type AjaxPageProps = {
    /**
     * Window to read WebSocket from (for tests).
     */
    win?: Window;
    /**
     * Enable ajax behaviour in the store (default true).
     */
    ajax?: boolean;
    /**
     * Prefix for all `path`-based requests.
     */
    baseUrl?: string;
    /**
     * Static cache-busting value used with disableCacheBusting.
     */
    staticVersion?: string;
    /**
     * Default store callback (json, text, response).
     */
    callback?: Function;
    /**
     * Theme registry keyed by theme name.
     */
    themes: Record<string, Component>;
    /**
     * Active theme name.
     */
    themePath?: string;
    /**
     * Suspense fallback (default "div").
     */
    fallback?: React.ReactNode;
    /**
     * Initialize a websocket connection.
     */
    webSocketUrl?: string;
    /**
     * Props passed through to the built theme.
     */
    themeProps?: Record<string, any>;
    /**
     * Remount key for the theme (e.g. /item/1 -> /item/2).
     */
    themeKey?: string | number;
};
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
declare const AjaxPage: (props: AjaxPageProps) => React.JSX.Element | null;
export default AjaxPage;
